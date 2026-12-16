import type {IncomingMessage, ServerResponse} from 'http';
import multer from 'multer';
import {
  dispatchContactEmail,
  getMailConfigStatus,
  uploadMiddleware,
  type UploadedAttachment,
} from '../server/contactService.ts';

export const config = {
  api: {
    bodyParser: false,
  },
};

interface UploadedFileShape {
  originalname: string;
  mimetype: string;
  size: number;
  buffer: Buffer;
}

interface MulterRequest extends IncomingMessage {
  body?: Record<string, unknown>;
  files?: UploadedFileShape[];
}

function runMulter(req: MulterRequest, res: ServerResponse): Promise<void> {
  return new Promise((resolve, reject) => {
    const handler = uploadMiddleware.array('attachments', 5);
    handler(req as never, res as never, (err: unknown) => {
      if (err) reject(err);
      else resolve();
    });
  });
}

function sendJson(res: ServerResponse, statusCode: number, payload: unknown): void {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(payload));
}

export default async function handler(req: MulterRequest, res: ServerResponse) {
  if (req.method === 'GET') {
    const status = getMailConfigStatus();
    return sendJson(res, 200, {ok: true, ...status});
  }

  if (req.method !== 'POST') {
    res.setHeader('Allow', 'GET, POST');
    return sendJson(res, 405, {ok: false, message: 'Método no permitido.'});
  }

  try {
    await runMulter(req, res);
  } catch (err) {
    if (err instanceof multer.MulterError) {
      const msg =
        err.code === 'LIMIT_FILE_SIZE'
          ? 'Uno de los archivos supera el tamaño máximo permitido de 5 MB.'
          : err.code === 'LIMIT_FILE_COUNT'
            ? 'Puedes adjuntar un máximo de 5 archivos por solicitud.'
            : 'Error al procesar los archivos adjuntos.';
      return sendJson(res, 400, {ok: false, code: 'VALIDATION_ERROR', message: msg});
    }
    return sendJson(res, 400, {
      ok: false,
      code: 'VALIDATION_ERROR',
      message: err instanceof Error ? err.message : 'Archivo adjunto no válido.',
    });
  }

  const rawFiles = Array.isArray(req.files) ? req.files : [];
  const attachments: UploadedAttachment[] = rawFiles.map((file) => ({
    originalName: file.originalname,
    mimeType: file.mimetype,
    size: file.size,
    buffer: file.buffer,
  }));

  const result = await dispatchContactEmail(req.body || {}, attachments);
  return sendJson(res, result.status, result);
}
