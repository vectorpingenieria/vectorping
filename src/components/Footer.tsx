import {Instagram, Mail, Phone} from 'lucide-react';
import {COMPANY_CONFIG, SERVICES_LIST} from '../data/siteData';
import type {LegalModalTab} from './LegalModal';

interface FooterProps {
  onOpenLegal: (tab: LegalModalTab) => void;
}

export function Footer({onOpenLegal}: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800 bg-[#070C17] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <a
              href="#inicio"
              aria-label={COMPANY_CONFIG.brandName}
              className="inline-flex items-center transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-500"
            >
              <img
                src={COMPANY_CONFIG.logoHorizontal}
                alt={COMPANY_CONFIG.brandName}
                className="h-11 w-auto object-contain mix-blend-lighten sm:h-12"
                loading="lazy"
              />
            </a>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-400">
              Ingeniería especializada en homologación de reformas de vehículos, camperizaciones,
              autocaravanas, homologaciones individuales y fichas técnicas reducidas con opción
              express en {COMPANY_CONFIG.reducedSheetTurnaround}.
            </p>
            <div className="mt-5 flex flex-col gap-2.5 text-sm">
              <a
                href={COMPANY_CONFIG.phoneHref}
                className="inline-flex items-center gap-2 text-slate-200 transition-colors hover:text-white"
              >
                <Phone className="h-4 w-4 text-blue-400" aria-hidden="true" />
                <span className="tabular-nums">{COMPANY_CONFIG.phoneDisplay}</span>
              </a>
              <a
                href={`mailto:${COMPANY_CONFIG.email}`}
                className="inline-flex items-center gap-2 text-slate-200 transition-colors hover:text-white"
              >
                <Mail className="h-4 w-4 text-blue-400" aria-hidden="true" />
                <span>{COMPANY_CONFIG.email}</span>
              </a>
            <a href="https://www.instagram.com/vectorplus_ingenieria/" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-slate-200 transition-colors hover:text-white"><Instagram className="h-4 w-4 text-blue-400" aria-hidden="true" /><span>@vectorplus_ingenieria</span></a>
            </div>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
              Servicios
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICES_LIST.map((service) => (
                <li key={service.id}>
                  <a
                    href="#servicios"
                    className="text-slate-300 transition-colors hover:text-white"
                  >
                    {service.shortTitle}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
              Navegación
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <a href="#inicio" className="text-slate-300 transition-colors hover:text-white">
                  Inicio
                </a>
              </li>
              <li>
                <a
                  href="#como-trabajamos"
                  className="text-slate-300 transition-colors hover:text-white"
                >
                  Cómo trabajamos
                </a>
              </li>
              <li>
                <a href="#galeria" className="text-slate-300 transition-colors hover:text-white">
                  Galería de trabajos
                </a>
              </li>
              <li>
                <a
                  href="#preguntas-frecuentes"
                  className="text-slate-300 transition-colors hover:text-white"
                >
                  Preguntas frecuentes
                </a>
              </li>
              <li>
                <a
                  href="#presupuesto"
                  className="font-semibold text-blue-400 transition-colors hover:text-blue-300"
                >
                  Solicitar presupuesto
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-slate-800/80 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center">
          <p>
            © {currentYear} {COMPANY_CONFIG.brandName}. Todos los derechos reservados.
          </p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() => onOpenLegal('legal')}
              className="cursor-pointer transition-colors hover:text-white"
            >
              Aviso legal
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="cursor-pointer transition-colors hover:text-white"
            >
              Política de privacidad
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
