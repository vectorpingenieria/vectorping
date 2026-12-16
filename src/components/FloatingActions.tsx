import {MessageCircle, Phone} from 'lucide-react';
import {COMPANY_CONFIG} from '../data/siteData';

export function FloatingActions() {
  return (
    <div
      aria-label="Accesos rápidos de contacto"
      className="fixed right-4 bottom-4 z-40 flex flex-row items-center gap-2.5 sm:right-6 sm:bottom-6 sm:flex-col sm:items-end"
    >
      <a
        href={COMPANY_CONFIG.phoneHref}
        aria-label={`Llamar al ${COMPANY_CONFIG.phoneDisplay}`}
        title={`Llamar: ${COMPANY_CONFIG.phoneDisplay}`}
        className="inline-flex h-11 w-11 items-center justify-center gap-2 rounded-full border border-slate-700 bg-[#0B1220] text-sm font-semibold text-white shadow-lg transition-transform duration-150 hover:scale-[1.03] hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-500 sm:h-12 sm:w-auto sm:px-4"
      >
        <Phone className="h-4 w-4 text-blue-400" aria-hidden="true" />
        <span className="hidden tabular-nums sm:inline">{COMPANY_CONFIG.phoneDisplay}</span>
      </a>

      <a
        href={COMPANY_CONFIG.whatsappHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contactar por WhatsApp"
        title="Contactar por WhatsApp"
        className="inline-flex h-11 w-11 items-center justify-center gap-2 rounded-full bg-emerald-600 text-sm font-semibold text-white shadow-lg transition-transform duration-150 hover:scale-[1.03] hover:bg-emerald-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-400 sm:h-12 sm:w-auto sm:px-4"
      >
        <MessageCircle className="h-5 w-5" aria-hidden="true" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    </div>
  );
}
