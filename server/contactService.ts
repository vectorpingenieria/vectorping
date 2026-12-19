import multer from 'multer';
import nodemailer from 'nodemailer';
import path from 'path';
import {Resend} from 'resend';

export interface ContactSubmission {
  fullName: string;
  phone: string;
  email: string;
  vehicleModel: string;
  licensePlate: string;
  serviceType: string;
  description: string;
  privacyAccepted: boolean;
}

export interface UploadedAttachment {
  originalName: string;
  mimeType: string;
  size: number;
  buffer: Buffer;
}

export interface ContactDispatchResult {
  ok: boolean;
  status: number;
  code: 'SENT' | 'VALIDATION_ERROR' | 'MAIL_NOT_CONFIGURED' | 'DELIVERY_ERROR';
  message: string;
  provider?: 'resend' | 'smtp';
  clientReceiptSent?: boolean;
}

export interface MailConfigStatus {
  configured: boolean;
  provider: 'resend' | 'smtp' | null;
  hasResend: boolean;
  hasSmtp: boolean;
}

const ALLOWED_SERVICES = new Set([
  'Homologación de reformas de vehículos',
  'Homologación de autocaravanas y camper',
  'Ficha técnica reducida (express en 4 h)',
  'Homologación individual / importación',
  'Informes y documentación técnica',
  'Asesoramiento ITV',
  'Consulta general',
]);

const ALLOWED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
  'application/pdf',
]);

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB por archivo
const MAX_FILES_COUNT = 5;

function readEnv(name: string): string {
  const raw = process.env[name];
  if (typeof raw !== 'string') return '';
  return raw.trim().replace(/^["']|["']$/g, '').trim();
}

export function getMailConfigStatus(): MailConfigStatus {
  const hasResend = Boolean(readEnv('RESEND_API_KEY'));
  const hasSmtp = Boolean(readEnv('SMTP_USER') && readEnv('SMTP_PASS'));

  return {
    configured: hasResend || hasSmtp,
    provider: hasResend ? 'resend' : hasSmtp ? 'smtp' : null,
    hasResend,
    hasSmtp,
  };
}

export const uploadMiddleware = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: MAX_FILE_SIZE_BYTES,
    files: MAX_FILES_COUNT,
  },
  fileFilter: (_req, file, cb) => {
    if (ALLOWED_MIME_TYPES.has(file.mimetype.toLowerCase())) {
      cb(null, true);
    } else {
      cb(new Error('Formato de archivo no permitido. Solo se aceptan JPG, PNG, WEBP o PDF.'));
    }
  },
});

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function sanitizeFilename(name: string): string {
  const base = path.basename(name).replace(/[^a-zA-Z0-9._-]/g, '_');
  return base.slice(0, 120) || 'adjunto';
}

function sanitizeText(value: unknown, maxLength: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLength);
}

export function validateContactBody(rawBody: Record<string, unknown>): {
  valid: boolean;
  error?: string;
  data?: ContactSubmission;
} {
  const fullName = sanitizeText(rawBody.fullName, 120);
  const phone = sanitizeText(rawBody.phone, 40);
  const email = sanitizeText(rawBody.email, 160).toLowerCase();
  const vehicleModel = sanitizeText(rawBody.vehicleModel, 140);
  const licensePlate = sanitizeText(rawBody.licensePlate, 24).toUpperCase();
  const serviceType = sanitizeText(rawBody.serviceType, 120);
  const description = sanitizeText(rawBody.description, 4000);
  const privacyRaw = rawBody.privacyAccepted;
  const privacyAccepted =
    privacyRaw === true || privacyRaw === 'true' || privacyRaw === 'on' || privacyRaw === '1';

  if (fullName.length < 2) {
    return {valid: false, error: 'Por favor, indica tu nombre y apellidos.'};
  }

  const cleanDigits = phone.replace(/[\s+()-]/g, '');
  if (cleanDigits.length < 7 || !/^[0-9+\s()-]{7,25}$/.test(phone)) {
    return {valid: false, error: 'Por favor, introduce un teléfono de contacto válido.'};
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailRegex.test(email)) {
    return {valid: false, error: 'Por favor, introduce un correo electrónico válido.'};
  }

  if (vehicleModel.length < 2) {
    return {valid: false, error: 'Indica la marca y modelo del vehículo.'};
  }

  if (!ALLOWED_SERVICES.has(serviceType)) {
    return {valid: false, error: 'Selecciona un tipo de servicio válido.'};
  }

  if (description.length < 10) {
    return {
      valid: false,
      error: 'Describe brevemente la reforma o consulta (mínimo 10 caracteres).',
    };
  }

  if (!privacyAccepted) {
    return {
      valid: false,
      error: 'Debes aceptar la política de privacidad para enviar la solicitud.',
    };
  }

  return {
    valid: true,
    data: {
      fullName,
      phone,
      email,
      vehicleModel,
      licensePlate,
      serviceType,
      description,
      privacyAccepted,
    },
  };
}

function buildAdminEmailHtml(data: ContactSubmission, attachmentsCount: number): string {
  const plateRow = data.licensePlate
    ? `<tr><td style="padding:8px 12px;color:#475569;font-weight:600;border-bottom:1px solid #e2e8f0;">Matrícula</td><td style="padding:8px 12px;color:#0f172a;border-bottom:1px solid #e2e8f0;">${escapeHtml(data.licensePlate)}</td></tr>`
    : '';

  return `
  <div style="font-family:Arial,Helvetica,sans-serif;max-width:640px;margin:0 auto;background:#ffffff;border:1px solid #e2e8f0;border-radius:8px;overflow:hidden;">
    <div style="background:#0B1220;padding:24px;color:#ffffff;">
      <p style="margin:0;font-size:12px;letter-spacing:1.5px;color:#60a5fa;text-transform:uppercase;font-weight:700;">Nueva Solicitud Web</p>
      <h1 style="margin:6px 0 0;font-size:20px;font-weight:700;color:#ffffff;">Vector Plus Ingeniería — Solicitud de Presupuesto</h1>
    </div>
    <div style="padding:24px;">
      <table style="width:100%;border-collapse:collapse;font-size:14px;">
        <tr>
          <td style="padding:8px 12px;color:#475569;font-weight:600;border-bottom:1px solid #e2e8f0;width:36%;">Nombre y apellidos</td>
          <td style="padding:8px 12px;color:#0f172a;border-bottom:1px solid #e2e8f0;">${escapeHtml(data.fullName)}</td>
        </tr>
        <tr>
          <td style="padding:8px 12px;color:#475569;font-weight:600;border-bottom:1px solid #e2e8f0;">Teléfono</td>
          <td style="padding:8px 12px;color:#0f172a;border-bottom:1px solid #e2e8f0;">${escapeHtml(data.phone)}</td>
        </tr>
        <tr>
          <td style="padding:8px 12px;color:#475569;font-weight:600;border-bottom:1px solid #e2e8f0;">Correo electrónico</td>
          <td style="padding:8px 12px;color:#0f172a;border-bottom:1px solid #e2e8f0;">${escapeHtml(data.email)}</td>
        </tr>
        <tr>
          <td style="padding:8px 12px;color:#475569;font-weight:600;border-bottom:1px solid #e2e8f0;">Vehículo</td>
          <td style="padding:8px 12px;color:#0f172a;border-bottom:1px solid #e2e8f0;">${escapeHtml(data.vehicleModel)}</td>
        </tr>
        ${plateRow}
        <tr>
          <td style="padding:8px 12px;color:#475569;font-weight:600;border-bottom:1px solid #e2e8f0;">Servicio solicitado</td>
          <td style="padding:8px 12px;color:#1d4ed8;font-weight:700;border-bottom:1px solid #e2e8f0;">${escapeHtml(data.serviceType)}</td>
        </tr>
        <tr>
          <td style="padding:8px 12px;color:#475569;font-weight:600;border-bottom:1px solid #e2e8f0;">Archivos adjuntos</td>
          <td style="padding:8px 12px;color:#0f172a;border-bottom:1px solid #e2e8f0;">${attachmentsCount} archivo(s)</td>
        </tr>
      </table>

      <div style="margin-top:20px;padding:16px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:6px;">
        <p style="margin:0 0 8px;font-size:13px;font-weight:700;color:#334155;">Descripción de la reforma o consulta:</p>
        <p style="margin:0;font-size:14px;line-height:1.6;color:#0f172a;white-space:pre-line;">${escapeHtml(data.description)}</p>
      </div>
    </div>
  </div>`;
}

function buildClientConfirmationHtml(data: ContactSubmission): string {
  return `
  <div style="font-family:Arial,Helvetica,sans-serif;max-width:600px;margin:0 auto;background:#ffffff;border:1px solid #e2e8f0;border-radius:8px;overflow:hidden;">
    <div style="background:#0B1220;padding:24px;color:#ffffff;">
      <h1 style="margin:0;font-size:20px;font-weight:700;color:#ffffff;">Hemos recibido tu solicitud</h1>
      <p style="margin:6px 0 0;font-size:14px;color:#cbd5e1;">Vector Plus Ingeniería</p>
    </div>
    <div style="padding:24px;color:#1e293b;font-size:14px;line-height:1.6;">
      <p>Hola <strong>${escapeHtml(data.fullName)}</strong>,</p>
      <p>Confirmamos la recepción de tu solicitud de presupuesto y documentación para tu vehículo <strong>${escapeHtml(data.vehicleModel)}</strong> (${escapeHtml(data.serviceType)}).</p>
      <p>Nuestro equipo técnico analizará la información facilitada y se pondrá en contacto contigo a la mayor brevedad para indicarte la viabilidad y el presupuesto detallado.</p>
      <hr style="border:none;border-top:1px solid #e2e8f0;margin:20px 0;" />
      <p style="margin:0;font-size:13px;color:#475569;">
        <strong>Contacto directo:</strong><br/>
        Teléfono / WhatsApp: 655 094 099<br/>
        Correo: vectorpingenieria@gmail.com
      </p>
    </div>
  </div>`;
}

export async function dispatchContactEmail(
  rawBody: Record<string, unknown>,
  files: UploadedAttachment[],
): Promise<ContactDispatchResult> {
  const validation = validateContactBody(rawBody);
  if (!validation.valid || !validation.data) {
    return {
      ok: false,
      status: 400,
      code: 'VALIDATION_ERROR',
      message: validation.error || 'Datos del formulario no válidos.',
    };
  }

  const data = validation.data;
  const recipientEmail = readEnv('CONTACT_RECIPIENT_EMAIL') || 'vectorpingenieria@gmail.com';
  const subject = `[Presupuesto] ${data.serviceType} - ${data.vehicleModel} (${data.fullName})`;

  const safeAttachments = files.map((file) => ({
    filename: sanitizeFilename(file.originalName),
    content: file.buffer,
    contentType: file.mimeType,
  }));

  // 1. Intento vía Resend (solo requiere RESEND_API_KEY; nunca exige SMTP)
  const resendKey = readEnv('RESEND_API_KEY');
  if (resendKey) {
    try {
      const resend = new Resend(resendKey);
      const customFrom = readEnv('RESEND_FROM_EMAIL');
      const fromAddress = customFrom || 'Vector Plus Ingeniería <onboarding@resend.dev>';

      const adminRes = await resend.emails.send({
        from: fromAddress,
        to: [recipientEmail],
        replyTo: data.email,
        subject,
        html: buildAdminEmailHtml(data, safeAttachments.length),
        ...(safeAttachments.length > 0
          ? {
              attachments: safeAttachments.map((a) => ({
                filename: a.filename,
                content: a.content,
              })),
            }
          : {}),
      });

      if (adminRes.error) {
        return {
          ok: false,
          status: 502,
          code: 'DELIVERY_ERROR',
          message: `Error al enviar mediante Resend: ${adminRes.error.message}`,
        };
      }

      let clientReceiptSent = false;
      if (customFrom) {
        const clientRes = await resend.emails.send({
          from: fromAddress,
          to: [data.email],
          subject: 'Confirmación de solicitud - Vector Plus Ingeniería',
          html: buildClientConfirmationHtml(data),
        });
        clientReceiptSent = !clientRes.error;
      }

      return {
        ok: true,
        status: 200,
        code: 'SENT',
        provider: 'resend',
        clientReceiptSent,
        message:
          'Solicitud enviada correctamente a Vector Plus Ingeniería. Revisaremos tu caso y te responderemos a la mayor brevedad.',
      };
    } catch (error) {
      return {
        ok: false,
        status: 502,
        code: 'DELIVERY_ERROR',
        message:
          error instanceof Error
            ? `No se pudo completar el envío por Resend: ${error.message}`
            : 'No se pudo completar el envío por correo.',
      };
    }
  }

  // 2. Alternativa vía SMTP (solo si RESEND_API_KEY no está configurada)
  const smtpUser = readEnv('SMTP_USER');
  const smtpPass = readEnv('SMTP_PASS');
  if (smtpUser && smtpPass) {
    try {
      const smtpHost = readEnv('SMTP_HOST') || 'smtp.gmail.com';
      const smtpPort = Number(readEnv('SMTP_PORT') || 465);

      const transporter = nodemailer.createTransport({
        host: smtpHost,
        port: smtpPort,
        secure: smtpPort === 465,
        auth: {
          user: smtpUser,
          pass: smtpPass,
        },
      });

      await transporter.sendMail({
        from: `"Vector Plus Ingeniería Web" <${smtpUser}>`,
        to: recipientEmail,
        replyTo: data.email,
        subject,
        html: buildAdminEmailHtml(data, safeAttachments.length),
        attachments: safeAttachments,
      });

      let clientReceiptSent = false;
      try {
        await transporter.sendMail({
          from: `"Vector Plus Ingeniería" <${smtpUser}>`,
          to: data.email,
          subject: 'Confirmación de solicitud - Vector Plus Ingeniería',
          html: buildClientConfirmationHtml(data),
        });
        clientReceiptSent = true;
      } catch {
        clientReceiptSent = false;
      }

      return {
        ok: true,
        status: 200,
        code: 'SENT',
        provider: 'smtp',
        clientReceiptSent,
        message:
          'Solicitud enviada correctamente a Vector Plus Ingeniería. También hemos enviado una confirmación a tu correo electrónico.',
      };
    } catch (error) {
      return {
        ok: false,
        status: 502,
        code: 'DELIVERY_ERROR',
        message:
          error instanceof Error
            ? `Error en el servidor SMTP: ${error.message}`
            : 'No se pudo enviar el correo mediante SMTP.',
      };
    }
  }

  // 3. Sin credenciales configuradas en el servidor en ejecución
  return {
    ok: false,
    status: 503,
    code: 'MAIL_NOT_CONFIGURED',
    message:
      'El servidor no detecta la variable RESEND_API_KEY en el entorno actual. Si la acabas de añadir en Vercel, ejecuta un Redeploy para aplicarla.',
  };
}
