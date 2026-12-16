import {
  ArrowRight,
  Caravan,
  Check,
  ClipboardList,
  Clock,
  FileCheck2,
  Globe,
  Info,
  ShieldCheck,
  Wrench,
} from 'lucide-react';
import {COMPANY_CONFIG, SERVICES_LIST, type ServiceItem} from '../data/siteData';
import {SafeImage} from './SafeImage';

interface ServicesSectionProps {
  onSelectService: (serviceFormValue: string) => void;
}

const ICON_MAP: Record<ServiceItem['iconName'], typeof Wrench> = {
  wrench: Wrench,
  caravan: Caravan,
  fileCheck: FileCheck2,
  globe: Globe,
  clipboardList: ClipboardList,
  shieldCheck: ShieldCheck,
};

export function ServicesSection({onSelectService}: ServicesSectionProps) {
  const handleConsultClick = (serviceFormValue: string) => {
    onSelectService(serviceFormValue);
    const target = document.getElementById('presupuesto');
    if (target) {
      target.scrollIntoView({behavior: 'smooth'});
    }
  };

  return (
    <section id="servicios" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Cabecera de sección */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-wide text-blue-700">
              Servicios de ingeniería del automóvil
            </p>
            <h2 className="mt-2 text-balance text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Soluciones técnicas para legalizar tu vehículo con seguridad
            </h2>
          </div>
          <p className="max-w-xl text-base leading-relaxed text-slate-600">
            Gestionamos expedientes de reforma, camperizaciones, importaciones y documentación
            técnica adaptada al vehículo y a la normativa aplicable.
          </p>
        </div>

        {/* Destacado comercial Fichas Reducidas desde 35 € */}
        <div className="mt-10 flex flex-col justify-between gap-6 rounded-xl border border-blue-200 bg-slate-900 p-6 text-white sm:p-8 lg:flex-row lg:items-center">
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-3 text-sm font-semibold text-orange-400">
              <span>Servicio destacado</span>
              <span aria-hidden="true" className="text-slate-500">
                ·
              </span>
              <span className="inline-flex items-center gap-1.5 text-blue-300">
                <Clock className="h-4 w-4" aria-hidden="true" />
                Posibilidad de tramitación en {COMPANY_CONFIG.reducedSheetTurnaround}
              </span>
            </div>
            <h3 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Fichas Técnicas Reducidas desde{' '}
              <span className="font-mono text-orange-400 tabular-nums">
                {COMPANY_CONFIG.reducedSheetBasePrice}
              </span>
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">
              Documentación técnica para la matriculación de vehículos importados y procedentes de la
              Unión Europea, con entrega ágil en 24 horas cuando la documentación del vehículo lo
              permite.
            </p>
          </div>
          <div className="shrink-0">
            <button
              type="button"
              onClick={() => handleConsultClick('Ficha técnica reducida (desde 35 €)')}
              className="inline-flex min-h-[48px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-orange-600 px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-orange-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400"
            >
              <span>Solicitar ficha reducida</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Grid de 6 servicios principales */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES_LIST.map((service) => {
            const Icon = ICON_MAP[service.iconName];
            const isHighlighted = Boolean(service.highlightTag);

            return (
              <article
                key={service.id}
                className={`flex flex-col overflow-hidden rounded-xl border transition-shadow duration-200 ${
                  isHighlighted
                    ? 'border-blue-300 bg-blue-50/40 shadow-sm'
                    : 'border-slate-200 bg-white hover:shadow-md'
                }`}
              >
                {service.image ? (
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-900">
                    <SafeImage
                      src={service.image}
                      alt={service.imageAlt || service.title}
                      className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                    />
                  </div>
                ) : (
                  <div className="flex items-center justify-between border-b border-slate-100 bg-slate-50 px-6 py-4">
                    <span className="font-mono text-sm font-semibold text-blue-700 tabular-nums">
                      {service.number}.
                    </span>
                    <Icon className="h-5 w-5 text-slate-700" aria-hidden="true" />
                  </div>
                )}

                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-semibold tracking-wide text-blue-700 tabular-nums">
                      {service.number}. {service.shortTitle}
                    </span>
                    {service.highlightTag && (
                      <span className="font-mono text-sm font-bold text-orange-600 tabular-nums">
                        {service.highlightTag}
                      </span>
                    )}
                  </div>

                  <h3 className="mt-2 text-lg font-bold leading-snug text-slate-900">
                    {service.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{service.summary}</p>

                  {service.highlightNote && (
                    <p className="mt-3 text-xs font-semibold text-blue-800">
                      {service.highlightNote}
                    </p>
                  )}

                  <ul className="mt-5 flex-1 space-y-2 border-t border-slate-100 pt-4 text-sm text-slate-700">
                    {service.items.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-blue-600"
                          aria-hidden="true"
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 pt-2">
                    <button
                      type="button"
                      onClick={() => handleConsultClick(service.formOptionValue)}
                      className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-lg border border-slate-900 bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-700 hover:border-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                    >
                      <span>Consultar servicio</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Nota técnica reglamentaria */}
        <div className="mt-10 flex items-start gap-3 rounded-xl border border-slate-200 bg-slate-50 p-5 text-sm leading-relaxed text-slate-600">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-blue-700" aria-hidden="true" />
          <p>
            <strong className="font-semibold text-slate-900">Información reglamentaria:</strong> La
            necesidad y disponibilidad de informes de conformidad, proyectos técnicos o intervención
            de terceros (como laboratorios acreditados o fabricantes) depende de la tipología de
            cada reforma, las características del vehículo y los requisitos reglamentarios vigentes
            en cada caso.
          </p>
        </div>
      </div>
    </section>
  );
}
