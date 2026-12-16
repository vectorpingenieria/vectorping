import {ArrowRight} from 'lucide-react';
import {PROCESS_STEPS} from '../data/siteData';

export function ProcessSection() {
  return (
    <section id="como-trabajamos" className="bg-[#0B1220] py-20 text-white sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-wide text-blue-400">
              Metodología de ingeniería
            </p>
            <h2 className="mt-2 text-balance text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Cómo trabajamos tu homologación paso a paso
            </h2>
          </div>
          <p className="max-w-xl text-base leading-relaxed text-slate-300">
            Un proceso claro y ordenado para analizar la viabilidad antes de actuar y acompañar tu
            expediente hasta la ITV.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((step) => (
            <div
              key={step.number}
              className="flex flex-col justify-between rounded-xl border border-slate-800 bg-[#111B2E] p-6"
            >
              <div>
                <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                  <span className="font-mono text-2xl font-bold text-orange-400 tabular-nums">
                    {step.number}
                  </span>
                  <span className="text-xs font-medium text-slate-400">Paso {step.number}</span>
                </div>
                <h3 className="mt-5 text-lg font-bold tracking-tight text-white">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 rounded-xl border border-slate-800 bg-[#111B2E] p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <h3 className="text-lg font-bold text-white">
              ¿Tienes dudas sobre si una modificación es viable en tu vehículo?
            </h3>
            <p className="mt-1 text-sm text-slate-300">
              Cuéntanos tu caso antes de comprar piezas o iniciar la instalación y te orientamos.
            </p>
          </div>
          <a
            href="#presupuesto"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-400"
          >
            <span>Consultar viabilidad</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
