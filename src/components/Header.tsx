import {Menu, X} from 'lucide-react';
import {useState} from 'react';
import {COMPANY_CONFIG} from '../data/siteData';

const NAV_LINKS = [
  {label: 'Servicios', href: '#servicios'},
  {label: 'Cómo trabajamos', href: '#como-trabajamos'},
  {label: 'Galería', href: '#galeria'},
  {label: 'Preguntas', href: '#preguntas-frecuentes'},
  {label: 'Contacto', href: '#presupuesto'},
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800/80 bg-[#0B1220]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Zona 1: Marca en una línea */}
        <a
          href="#inicio"
          className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap text-base font-bold tracking-tight text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-500 sm:text-lg"
        >
          <svg
            width="28"
            height="28"
            viewBox="0 0 32 32"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="shrink-0"
          >
            <rect width="32" height="32" rx="6" fill="#1D4ED8" />
            <path
              d="M7 10L13.5 23L20 10"
              stroke="#FFFFFF"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M22.5 11.5V20.5M18 16H27"
              stroke="#F97316"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
          <span>{COMPANY_CONFIG.brandName}</span>
        </a>

        {/* Zona 2: Enlaces de navegación */}
        <nav aria-label="Navegación principal" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="shrink-0 whitespace-nowrap text-sm font-medium text-slate-300 underline-offset-8 transition-colors duration-150 hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-500"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zona 3: Acción principal + menú móvil */}
        <div className="flex shrink-0 items-center gap-3">
          <a
            href="#presupuesto"
            className="hidden shrink-0 whitespace-nowrap rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400 sm:inline-flex"
          >
            Solicitar presupuesto
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-slate-700 text-slate-200 transition-colors hover:bg-slate-800 focus-visible:outline-2 focus-visible:outline-blue-500 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Menú móvil desplegable */}
      {mobileOpen && (
        <nav
          aria-label="Navegación móvil"
          className="border-t border-slate-800 bg-[#0B1220] px-4 py-4 lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className="flex min-h-[44px] items-center rounded-lg px-3 py-2 text-base font-medium text-slate-200 transition-colors hover:bg-slate-800 hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#presupuesto"
              onClick={handleNavClick}
              className="mt-2 flex min-h-[44px] items-center justify-center rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
            >
              Solicitar presupuesto
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
