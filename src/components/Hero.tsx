import {ArrowRight, CheckCircle2, FileText, Phone, Shield, UserCheck} from 'lucide-react';
import {COMPANY_CONFIG, HERO_CONTENT} from '../data/siteData';
import {SafeImage} from './SafeImage';

const ADVANTAGE_ICONS = [UserCheck, Shield, FileText, CheckCircle2];

export function Hero() {
  return (
    <section id="inicio" className="relative bg-[#0B1220] text-white">
      {/* Contenedor visual principal */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0">
          <SafeImage
            src={HERO_CONTENT.heroImage}
            alt={HERO_CONTENT.heroImageAlt}
            loading="eager"
            className="h-full w-full object-cover object-center"
          />
          <div
            className="absolute inset-0 bg-gradient-to-r from-[#070C17]/95 via-[#0B1220]/85 to-[#0B1220]/45"
            aria-hidden="true"
          />
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#0B1220] via-transparent to-[#0B1220]/40"
            aria-hidden="true"
          />
        </div>

        <div className="relative mx-auto max-w-7xl px-4 py-20 sm:px-6 sm:py-28 lg:px-8 lg:py-36">
          <div className="max-w-3xl">
            <p className="mb-4 text-sm font-semibold tracking-wide text-blue-400">
              Ingeniería del automóvil · Homologaciones · Fichas reducidas desde{' '}
              <span className="font-mono text-orange-400 tabular-nums">
                {COMPANY_CONFIG.reducedSheetBasePrice}
              </span>
            </p>

            <h1 className="max-w-2xl text-balance text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl lg:leading-[1.08]">
              {HERO_CONTENT.headline}
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-200 sm:text-lg">
              {HERO_CONTENT.subtitle}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#presupuesto"
                className="inline-flex min-h-[48px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold tracking-wide text-white transition-colors duration-150 hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
              >
                <span>{HERO_CONTENT.primaryCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#servicios"
                className="inline-flex min-h-[48px] shrink-0 items-center whitespace-nowrap rounded-lg border border-slate-500/70 bg-slate-900/60 px-6 py-3 text-sm font-semibold tracking-wide text-white backdrop-blur-sm transition-colors duration-150 hover:border-white hover:bg-slate-800/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                {HERO_CONTENT.secondaryCta}
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-300">
              <a
                href={COMPANY_CONFIG.phoneHref}
                className="inline-flex items-center gap-2 font-medium text-slate-200 transition-colors hover:text-white"
              >
                <Phone className="h-4 w-4 text-orange-400" aria-hidden="true" />
                <span className="tabular-nums">Atención directa: {COMPANY_CONFIG.phoneDisplay}</span>
              </a>
              <span aria-hidden="true" className="hidden text-slate-600 sm:inline">
                ·
              </span>
              <span className="text-slate-300">
                Tramitación de fichas reducidas en{' '}
                <strong className="font-semibold text-white">
                  {COMPANY_CONFIG.reducedSheetTurnaround}
                </strong>{' '}
                según documentación
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Banda inferior de 4 ventajas corporativas */}
      <div className="border-t border-slate-800 bg-[#0E1729]">
        <div className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-slate-800 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
          {HERO_CONTENT.advantages.map((item, idx) => {
            const Icon = ADVANTAGE_ICONS[idx] || CheckCircle2;
            return (
              <div key={item.title} className="flex items-start gap-3.5 px-5 py-6 lg:px-6">
                <Icon className="mt-0.5 h-5 w-5 shrink-0 text-blue-400" aria-hidden="true" />
                <div>
                  <h2 className="text-sm font-semibold text-white">{item.title}</h2>
                  <p className="mt-1 text-xs leading-relaxed text-slate-300">{item.detail}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
