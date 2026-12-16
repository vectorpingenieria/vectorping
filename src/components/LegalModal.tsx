import {X} from 'lucide-react';
import {COMPANY_CONFIG} from '../data/siteData';

export type LegalModalTab = 'privacy' | 'legal' | null;

interface LegalModalProps {
  activeTab: LegalModalTab;
  onClose: () => void;
}

export function LegalModal({activeTab, onClose}: LegalModalProps) {
  if (!activeTab) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
      onClick={onClose}
    >
      <div
        className="max-h-[85vh] w-full max-w-2xl overflow-y-auto rounded-xl border border-slate-200 bg-white p-6 text-slate-800 shadow-2xl sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4">
          <h3 id="legal-modal-title" className="text-xl font-bold text-slate-900">
            {activeTab === 'privacy' ? 'Política de Privacidad' : 'Aviso Legal'}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar ventana legal"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100 hover:text-slate-900"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {activeTab === 'privacy' ? (
          <div className="mt-5 space-y-4 text-sm leading-relaxed text-slate-600">
            <p>
              <strong>Responsable del tratamiento:</strong> {COMPANY_CONFIG.brandName}. Correo de
              contacto: {COMPANY_CONFIG.email}. Teléfono: {COMPANY_CONFIG.phoneDisplay}.
            </p>
            <p>
              <strong>Finalidad:</strong> Los datos personales, técnicos del vehículo y archivos
              adjuntos facilitados a través del formulario de presupuesto se utilizan exclusivamente
              para estudiar la viabilidad técnica de la solicitud, emitir presupuestos y gestionar
              la comunicación profesional solicitada por el interesado.
            </p>
            <p>
              <strong>Legitimación y conservación:</strong> El tratamiento se basa en el
              consentimiento expreso del usuario al marcar la casilla de aceptación y en la
              aplicación de medidas precontractuales. Los datos se conservarán durante el tiempo
              necesario para atender la consulta o cumplir con las obligaciones legales aplicables.
            </p>
            <p>
              <strong>Derechos:</strong> Puedes solicitar el acceso, rectificación, supresión,
              limitación u oposición al tratamiento de tus datos escribiendo a{' '}
              <a
                href={`mailto:${COMPANY_CONFIG.email}`}
                className="font-semibold text-blue-700 underline"
              >
                {COMPANY_CONFIG.email}
              </a>
              .
            </p>
          </div>
        ) : (
          <div className="mt-5 space-y-4 text-sm leading-relaxed text-slate-600">
            <p>
              <strong>Titular del sitio web:</strong> {COMPANY_CONFIG.brandName}. Correo
              electrónico: {COMPANY_CONFIG.email}. Teléfono de contacto: {COMPANY_CONFIG.phoneDisplay}.
            </p>
            <p>
              <strong>Objeto:</strong> Este sitio web ofrece información sobre servicios de
              ingeniería del automóvil, estudio de viabilidad de reformas, documentación técnica y
              fichas técnicas reducidas.
            </p>
            <p>
              <strong>Alcance técnico y reglamentario:</strong> La información publicada tiene
              carácter orientativo. La viabilidad final de cualquier reforma o matriculación y la
              necesidad de informes de conformidad, proyectos técnicos o intervención de terceros
              dependen de las características concretas del vehículo y de la normativa vigente en
              cada caso.
            </p>
          </div>
        )}

        <div className="mt-6 flex justify-end border-t border-slate-200 pt-4">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[40px] cursor-pointer rounded-lg bg-slate-900 px-5 py-2 text-sm font-semibold text-white hover:bg-slate-800"
          >
            Entendido
          </button>
        </div>
      </div>
    </div>
  );
}
