import {ArrowRight, ChevronDown} from 'lucide-react';
import {useState} from 'react';
import {FAQ_ITEMS} from '../data/siteData';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  const toggleItem = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="preguntas-frecuentes" className="bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="text-sm font-semibold tracking-wide text-blue-700">
              Preguntas frecuentes
            </p>
            <h2 className="mt-2 text-balance text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Resolvemos tus dudas antes de homologar
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Respuestas técnicas claras sobre plazos, requisitos de ITV, reformas conjuntas,
              camperizaciones y fichas reducidas. Cada expediente se valora de forma individual
              según el vehículo y la reforma.
            </p>
            <div className="mt-8">
              <a
                href="#presupuesto"
                className="inline-flex min-h-[44px] items-center gap-2 whitespace-nowrap rounded-lg bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                <span>Consultar mi caso concreto</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="divide-y divide-slate-200 border-t border-b border-slate-200 lg:col-span-8">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id}>
                  <h3>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`${item.id}-panel`}
                      onClick={() => toggleItem(item.id)}
                      className="flex min-h-[56px] w-full cursor-pointer items-center justify-between gap-4 py-5 text-left text-base font-semibold text-slate-900 transition-colors hover:text-blue-700 focus-visible:outline-2 focus-visible:outline-blue-600 sm:text-lg"
                    >
                      <span>{item.question}</span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-slate-500 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-blue-700' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                  </h3>
                  {isOpen && (
                    <div
                      id={`${item.id}-panel`}
                      className="pb-5 pr-8 text-sm leading-relaxed text-slate-600 sm:text-base"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
