import {
  AlertCircle,
  CheckCircle2,
  FileUp,
  Instagram,
  Loader2,
  Mail,
  MessageCircle,
  Paperclip,
  Phone,
  Send,
  Trash2,
} from 'lucide-react';
import {useEffect, useRef, useState, type ChangeEvent, type FormEvent} from 'react';
import {COMPANY_CONFIG, SERVICE_FORM_OPTIONS} from '../data/siteData';

interface ContactSectionProps {
  selectedService: string;
  onSelectService: (value: string) => void;
  onOpenPrivacy: () => void;
}

interface SubmitFeedback {
  type: 'success' | 'error' | 'config_pending';
  message: string;
  clientReceiptSent?: boolean;
}

const MAX_FILES = 5;
const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ALLOWED_EXTENSIONS = ['.jpg', '.jpeg', '.png', '.webp', '.pdf'];

export function ContactSection({
  selectedService,
  onSelectService,
  onOpenPrivacy,
}: ContactSectionProps) {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [vehicleModel, setVehicleModel] = useState('');
  const [licensePlate, setLicensePlate] = useState('');
  const [serviceType, setServiceType] = useState(
    selectedService || SERVICE_FORM_OPTIONS[0],
  );
  const [description, setDescription] = useState('');
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [files, setFiles] = useState<File[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<SubmitFeedback | null>(null);
  const [serverMailStatus, setServerMailStatus] = useState<{
    checked: boolean;
    configured: boolean;
    provider: 'resend' | 'smtp' | null;
  }>({checked: false, configured: true, provider: null});
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (selectedService && SERVICE_FORM_OPTIONS.includes(selectedService)) {
      setServiceType(selectedService);
    }
  }, [selectedService]);

  useEffect(() => {
    const controller = new AbortController();
    fetch('/api/contact', {method: 'GET', signal: controller.signal})
      .then((res) => (res.ok ? res.json() : null))
      .then(
        (
          data: {
            ok?: boolean;
            configured?: boolean;
            provider?: 'resend' | 'smtp' | null;
          } | null,
        ) => {
          if (!data || typeof data.configured !== 'boolean') return;
          setServerMailStatus({
            checked: true,
            configured: data.configured,
            provider: data.provider ?? null,
          });
        },
      )
      .catch(() => {
        // Silencioso: si falla la comprobación previa, el envío POST responderá directamente
      });

    return () => controller.abort();
  }, []);

  const handleFilesChange = (event: ChangeEvent<HTMLInputElement>) => {
    const incoming = Array.from(event.target.files || []);
    if (incoming.length === 0) return;

    const validIncoming: File[] = [];
    for (const file of incoming) {
      const lowerName = file.name.toLowerCase();
      const hasAllowedExt = ALLOWED_EXTENSIONS.some((ext) => lowerName.endsWith(ext));
      if (!hasAllowedExt) {
        setFeedback({
          type: 'error',
          message: `El archivo "${file.name}" no tiene un formato permitido (solo JPG, PNG, WEBP o PDF).`,
        });
        continue;
      }
      if (file.size > MAX_FILE_SIZE) {
        setFeedback({
          type: 'error',
          message: `El archivo "${file.name}" supera el límite de 5 MB por archivo.`,
        });
        continue;
      }
      validIncoming.push(file);
    }

    setFiles((prev) => {
      const combined = [...prev, ...validIncoming];
      if (combined.length > MAX_FILES) {
        setFeedback({
          type: 'error',
          message: `Se permiten como máximo ${MAX_FILES} archivos adjuntos por solicitud.`,
        });
      }
      return combined.slice(0, MAX_FILES);
    });

    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const removeFile = (index: number) => {
    setFiles((prev) => prev.filter((_, idx) => idx !== index));
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `Solicitud presupuesto: ${serviceType} - ${vehicleModel || 'Vehículo'}`,
    );
    const body = encodeURIComponent(
      [
        `Nombre y apellidos: ${fullName}`,
        `Teléfono: ${phone}`,
        `Correo electrónico: ${email}`,
        `Vehículo: ${vehicleModel}`,
        licensePlate ? `Matrícula: ${licensePlate}` : '',
        `Servicio solicitado: ${serviceType}`,
        '',
        'Descripción de la reforma o consulta:',
        description,
      ]
        .filter(Boolean)
        .join('\n'),
    );
    return `mailto:${COMPANY_CONFIG.email}?subject=${subject}&body=${body}`;
  };

  const buildWhatsappFallbackHref = () => {
    const text = encodeURIComponent(
      `Hola Vector Plus Ingeniería, solicito presupuesto:\n- Nombre: ${fullName}\n- Teléfono: ${phone}\n- Vehículo: ${vehicleModel}\n- Servicio: ${serviceType}\n- Consulta: ${description}`,
    );
    return `https://wa.me/34655094099?text=${text}`;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFeedback(null);

    if (fullName.trim().length < 2) {
      setFeedback({type: 'error', message: 'Introduce tu nombre y apellidos.'});
      return;
    }
    if (phone.replace(/[\s+()-]/g, '').length < 7) {
      setFeedback({type: 'error', message: 'Introduce un teléfono de contacto válido.'});
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setFeedback({type: 'error', message: 'Introduce un correo electrónico válido.'});
      return;
    }
    if (vehicleModel.trim().length < 2) {
      setFeedback({type: 'error', message: 'Indica la marca y modelo de tu vehículo.'});
      return;
    }
    if (description.trim().length < 10) {
      setFeedback({
        type: 'error',
        message: 'Describe brevemente la reforma o documentación que necesitas (mínimo 10 caracteres).',
      });
      return;
    }
    if (!privacyAccepted) {
      setFeedback({
        type: 'error',
        message: 'Debes aceptar la política de privacidad antes de enviar la solicitud.',
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const formData = new FormData();
      formData.append('fullName', fullName.trim());
      formData.append('phone', phone.trim());
      formData.append('email', email.trim());
      formData.append('vehicleModel', vehicleModel.trim());
      formData.append('licensePlate', licensePlate.trim());
      formData.append('serviceType', serviceType);
      formData.append('description', description.trim());
      formData.append('privacyAccepted', 'true');

      for (const file of files) {
        formData.append('attachments', file);
      }

      const response = await fetch('/api/contact', {
        method: 'POST',
        body: formData,
      });

      const payload = (await response.json().catch(() => null)) as {
        ok?: boolean;
        code?: string;
        message?: string;
        clientReceiptSent?: boolean;
      } | null;

      if (response.ok && payload?.ok) {
        setServerMailStatus((prev) => ({...prev, checked: true, configured: true}));
        setFeedback({
          type: 'success',
          message:
            payload.message ||
            'Hemos recibido tu solicitud correctamente. Nuestro equipo técnico te responderá a la mayor brevedad.',
          clientReceiptSent: payload.clientReceiptSent,
        });
        setFullName('');
        setPhone('');
        setEmail('');
        setVehicleModel('');
        setLicensePlate('');
        setDescription('');
        setFiles([]);
        setPrivacyAccepted(false);
        return;
      }

      if (payload?.code === 'MAIL_NOT_CONFIGURED') {
        setServerMailStatus({checked: true, configured: false, provider: null});
        setFeedback({
          type: 'config_pending',
          message:
            payload.message ||
            'El servidor no detecta la variable RESEND_API_KEY en el entorno en ejecución.',
        });
        return;
      }

      setFeedback({
        type: 'error',
        message:
          payload?.message ||
          'No se ha podido enviar la solicitud en este momento. Inténtalo de nuevo o contáctanos por WhatsApp o teléfono.',
      });
    } catch {
      setFeedback({
        type: 'error',
        message:
          'Error de conexión con el servidor al enviar el formulario. Puedes intentarlo de nuevo o escribirnos directamente por WhatsApp.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="presupuesto" className="bg-slate-100 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Columna izquierda: información de contacto y documentación */}
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold tracking-wide text-blue-700">
              Contacto y solicitud de presupuesto
            </p>
            <h2 className="mt-2 text-balance text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Cuéntanos tu proyecto y recibe tu presupuesto técnico
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Analizamos tu vehículo y las modificaciones que deseas legalizar para indicarte los
              pasos, la documentación necesaria y la valoración exacta sin compromiso.
            </p>

            {/* Tarjeta de canales directos */}
            <div className="mt-8 space-y-4 rounded-xl border border-slate-200 bg-white p-6">
              <h3 className="text-sm font-bold tracking-wide text-slate-900">
                Canales de atención directa
              </h3>

              <a
                href={COMPANY_CONFIG.phoneHref}
                className="flex min-h-[48px] items-center gap-3.5 rounded-lg border border-slate-200 p-3.5 text-slate-900 transition-colors hover:border-blue-600 hover:bg-blue-50/50"
              >
                <Phone className="h-5 w-5 shrink-0 text-blue-700" aria-hidden="true" />
                <div>
                  <p className="text-xs font-medium text-slate-500">Teléfono</p>
                  <p className="font-mono text-base font-bold text-slate-900 tabular-nums">
                    {COMPANY_CONFIG.phoneDisplay}
                  </p>
                </div>
              </a>

              <a
                href={`mailto:${COMPANY_CONFIG.email}`}
                className="flex min-h-[48px] items-center gap-3.5 rounded-lg border border-slate-200 p-3.5 text-slate-900 transition-colors hover:border-blue-600 hover:bg-blue-50/50"
              >
                <Mail className="h-5 w-5 shrink-0 text-blue-700" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="text-xs font-medium text-slate-500">Correo electrónico</p>
                  <p className="truncate text-sm font-semibold text-slate-900 sm:text-base">
                    {COMPANY_CONFIG.email}
                  </p>
                </div>
              </a>

              <a href="https://www.instagram.com/vectorplus_ingenieria/" target="_blank" rel="noopener noreferrer" className="flex min-h-[48px] items-center gap-3.5 rounded-lg border border-slate-200 p-3.5 text-slate-900 transition-colors hover:border-blue-600"><Instagram className="h-5 w-5 shrink-0 text-blue-600" aria-hidden="true" /><div><span className="block text-[10px] font-bold tracking-wider text-slate-400 uppercase">Instagram</span><span className="mt-0.5 block text-sm font-bold">@vectorplus_ingenieria</span></div></a>
              <a
                href={COMPANY_CONFIG.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[48px] items-center justify-center gap-2 rounded-lg bg-emerald-600 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
              >
                <MessageCircle className="h-5 w-5" aria-hidden="true" />
                <span>Consultar por WhatsApp</span>
              </a>
            </div>

            {/* Recordatorio comercial + documentación útil */}
            <div className="mt-6 rounded-xl border border-slate-800 bg-[#0B1220] p-6 text-white">
              <p className="text-sm font-semibold text-orange-400">
                Fichas reducidas · Opción express en {COMPANY_CONFIG.reducedSheetTurnaround}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                Para agilizar la valoración, puedes adjuntar fotos de la{' '}
                <strong className="font-semibold text-white">ficha técnica</strong>, el{' '}
                <strong className="font-semibold text-white">permiso de circulación</strong> y
                fotografías de las piezas o modificaciones a homologar.
              </p>
            </div>
          </div>

          {/* Columna derecha: Formulario de presupuesto */}
          <div className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8 lg:col-span-7">
            <div className="flex items-center gap-3.5">
              <img
                src={COMPANY_CONFIG.logoIcon}
                alt="Vector Plus Ingeniería"
                className="h-12 w-12 shrink-0 object-contain mix-blend-multiply"
                loading="lazy"
              />
              <div>
                <h3 className="text-xl font-bold text-slate-900">
                  Formulario de solicitud de presupuesto
                </h3>
                <p className="mt-0.5 text-sm text-slate-600">
                  Los datos y archivos adjuntos se envían directamente al correo técnico de{' '}
                  <span className="font-medium text-slate-800">{COMPANY_CONFIG.brandName}</span>.
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-sm font-semibold text-slate-800"
                  >
                    Nombre y apellidos <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="fullName"
                    name="fullName"
                    type="text"
                    required
                    autoComplete="name"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Ej. Carlos Martínez López"
                    className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-2 focus:outline-blue-600/20"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-semibold text-slate-800">
                    Teléfono <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Ej. 655 094 099"
                    className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-2 focus:outline-blue-600/20"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="email" className="block text-sm font-semibold text-slate-800">
                    Correo electrónico <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="tu@correo.com"
                    className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-2 focus:outline-blue-600/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="vehicleModel"
                    className="block text-sm font-semibold text-slate-800"
                  >
                    Marca y modelo del vehículo <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="vehicleModel"
                    name="vehicleModel"
                    type="text"
                    required
                    value={vehicleModel}
                    onChange={(e) => setVehicleModel(e.target.value)}
                    placeholder="Ej. Volkswagen Golf GTI / Fiat Ducato L2H2"
                    className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-2 focus:outline-blue-600/20"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="licensePlate"
                    className="block text-sm font-semibold text-slate-800"
                  >
                    Matrícula <span className="font-normal text-slate-500">(opcional)</span>
                  </label>
                  <input
                    id="licensePlate"
                    name="licensePlate"
                    type="text"
                    value={licensePlate}
                    onChange={(e) => setLicensePlate(e.target.value)}
                    placeholder="Ej. 1234 ABC"
                    className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm uppercase text-slate-900 placeholder:normal-case placeholder:text-slate-400 focus:border-blue-600 focus:outline-2 focus:outline-blue-600/20"
                  />
                </div>

                <div>
                  <label
                    htmlFor="serviceType"
                    className="block text-sm font-semibold text-slate-800"
                  >
                    Tipo de servicio solicitado <span className="text-red-600">*</span>
                  </label>
                  <select
                    id="serviceType"
                    name="serviceType"
                    value={serviceType}
                    onChange={(e) => {
                      setServiceType(e.target.value);
                      onSelectService(e.target.value);
                    }}
                    className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:border-blue-600 focus:outline-2 focus:outline-blue-600/20"
                  >
                    {SERVICE_FORM_OPTIONS.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="description"
                  className="block text-sm font-semibold text-slate-800"
                >
                  Descripción de la reforma o consulta <span className="text-red-600">*</span>
                </label>
                <textarea
                  id="description"
                  name="description"
                  rows={4}
                  required
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Indica qué piezas o reformas quieres homologar (marca/referencia si las tienes), o si necesitas una ficha reducida para matriculación..."
                  className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-2 focus:outline-blue-600/20"
                />
              </div>

              {/* Adjuntar fotografías y documentación */}
              <div>
                <label className="block text-sm font-semibold text-slate-800">
                  Adjuntar fotografías y documentación del vehículo{' '}
                  <span className="font-normal text-slate-500">(opcional · máx. 5 archivos)</span>
                </label>

                <div className="mt-1.5 rounded-lg border border-dashed border-slate-300 bg-slate-50 p-4 transition-colors hover:border-blue-500">
                  <div className="flex flex-col items-center justify-center gap-2 text-center sm:flex-row sm:justify-between sm:text-left">
                    <div className="flex items-center gap-3">
                      <FileUp className="h-5 w-5 shrink-0 text-blue-700" aria-hidden="true" />
                      <div>
                        <p className="text-sm font-medium text-slate-800">
                          Ficha técnica, permiso de circulación o fotos de las piezas
                        </p>
                        <p className="text-xs text-slate-500">
                          Formatos JPG, PNG, WEBP o PDF · Máximo 5 MB por archivo
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="inline-flex min-h-[40px] shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 transition-colors hover:bg-slate-100"
                    >
                      <Paperclip className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Seleccionar archivos</span>
                    </button>
                  </div>

                  <input
                    ref={fileInputRef}
                    type="file"
                    multiple
                    accept=".jpg,.jpeg,.png,.webp,.pdf,image/jpeg,image/png,image/webp,application/pdf"
                    onChange={handleFilesChange}
                    className="sr-only"
                    aria-label="Adjuntar fotografías y documentación del vehículo"
                  />

                  {files.length > 0 && (
                    <ul className="mt-3 space-y-2 border-t border-slate-200 pt-3">
                      {files.map((file, idx) => (
                        <li
                          key={`${file.name}-${idx}`}
                          className="flex items-center justify-between gap-3 rounded-md bg-white px-3 py-2 text-xs text-slate-700 shadow-2xs"
                        >
                          <span className="truncate font-medium">
                            {file.name}{' '}
                            <span className="font-mono text-slate-400 tabular-nums">
                              ({(file.size / 1024 / 1024).toFixed(2)} MB)
                            </span>
                          </span>
                          <button
                            type="button"
                            onClick={() => removeFile(idx)}
                            aria-label={`Eliminar ${file.name}`}
                            className="inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded text-slate-400 hover:bg-red-50 hover:text-red-600"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>

              {/* Política de privacidad */}
              <div className="flex items-start gap-3">
                <input
                  id="privacyAccepted"
                  name="privacyAccepted"
                  type="checkbox"
                  required
                  checked={privacyAccepted}
                  onChange={(e) => setPrivacyAccepted(e.target.checked)}
                  className="mt-1 h-4 w-4 shrink-0 cursor-pointer rounded border-slate-300 text-blue-600 focus:ring-blue-600"
                />
                <label htmlFor="privacyAccepted" className="text-xs leading-relaxed text-slate-600">
                  He leído y acepto la{' '}
                  <button
                    type="button"
                    onClick={onOpenPrivacy}
                    className="cursor-pointer font-semibold text-blue-700 underline underline-offset-2 hover:text-blue-800"
                  >
                    Política de Privacidad
                  </button>{' '}
                  y autorizo el tratamiento de mis datos y documentación adjunta para la elaboración
                  del presupuesto y gestión de mi consulta. <span className="text-red-600">*</span>
                </label>
              </div>

              {/* Aviso si el servidor confirma que falta configurar RESEND_API_KEY */}
              {serverMailStatus.checked && !serverMailStatus.configured && !feedback && (
                <div
                  role="status"
                  className="rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm text-amber-950"
                >
                  <div className="flex items-start gap-3">
                    <AlertCircle
                      className="mt-0.5 h-5 w-5 shrink-0 text-amber-600"
                      aria-hidden="true"
                    />
                    <div className="space-y-1.5 text-xs text-amber-900">
                      <p className="text-sm font-semibold text-amber-950">
                        Envío automático pendiente de activar en este servidor
                      </p>
                      <p>
                        El servidor actual no detecta la variable de entorno{' '}
                        <code className="font-mono font-semibold">RESEND_API_KEY</code>. Si ya la
                        has guardado en Vercel, realiza un <strong>Redeploy</strong> del proyecto
                        para que el servidor aplique la variable. También puedes enviar tu consulta
                        directamente por WhatsApp o correo:
                      </p>
                      <div className="flex flex-wrap gap-2 pt-1.5">
                        <a
                          href={buildMailtoHref()}
                          className="inline-flex items-center gap-1.5 rounded-md bg-slate-900 px-3 py-1.5 font-semibold text-white hover:bg-slate-800"
                        >
                          <Mail className="h-3.5 w-3.5" />
                          <span>Abrir en tu correo</span>
                        </a>
                        <a
                          href={buildWhatsappFallbackHref()}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-md bg-emerald-600 px-3 py-1.5 font-semibold text-white hover:bg-emerald-700"
                        >
                          <MessageCircle className="h-3.5 w-3.5" />
                          <span>Enviar por WhatsApp</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Mensajes de estado tras envío */}
              {feedback && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`rounded-lg border p-4 text-sm ${
                    feedback.type === 'success'
                      ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                      : feedback.type === 'config_pending'
                        ? 'border-amber-300 bg-amber-50 text-amber-950'
                        : 'border-red-200 bg-red-50 text-red-900'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    {feedback.type === 'success' ? (
                      <CheckCircle2
                        className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600"
                        aria-hidden="true"
                      />
                    ) : (
                      <AlertCircle
                        className={`mt-0.5 h-5 w-5 shrink-0 ${
                          feedback.type === 'config_pending' ? 'text-amber-600' : 'text-red-600'
                        }`}
                        aria-hidden="true"
                      />
                    )}
                    <div className="space-y-2">
                      <p className="font-semibold">{feedback.message}</p>
                      {feedback.type === 'success' && (
                        <p className="text-xs text-emerald-800">
                          Tu solicitud ha quedado registrada y enviada a{' '}
                          <strong>{COMPANY_CONFIG.email}</strong>.
                          {feedback.clientReceiptSent
                            ? ' Además, hemos enviado un correo de confirmación a tu dirección.'
                            : ''}
                        </p>
                      )}
                      {feedback.type === 'config_pending' && (
                        <div className="space-y-2 text-xs text-amber-900">
                          <p>
                            El servidor no recibe todavía{' '}
                            <code className="font-mono font-semibold">RESEND_API_KEY</code> en este
                            despliegue. Si acabas de configurarla en Vercel, ejecuta un{' '}
                            <strong>Redeploy</strong>. Mientras tanto, puedes enviar tu solicitud
                            directamente con un clic:
                          </p>
                          <div className="flex flex-wrap gap-2 pt-1">
                            <a
                              href={buildMailtoHref()}
                              className="inline-flex items-center gap-1.5 rounded-md bg-slate-900 px-3 py-1.5 font-semibold text-white hover:bg-slate-800"
                            >
                              <Mail className="h-3.5 w-3.5" />
                              <span>Abrir en tu correo</span>
                            </a>
                            <a
                              href={buildWhatsappFallbackHref()}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-md bg-emerald-600 px-3 py-1.5 font-semibold text-white hover:bg-emerald-700"
                            >
                              <MessageCircle className="h-3.5 w-3.5" />
                              <span>Enviar por WhatsApp</span>
                            </a>
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex min-h-[50px] w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3.5 text-sm font-bold tracking-wide text-white transition-colors duration-150 hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-65 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>ENVIANDO SOLICITUD...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>ENVIAR SOLICITUD</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
