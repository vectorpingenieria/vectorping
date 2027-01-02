import {ArrowRight, Maximize2, X} from 'lucide-react';
import {useMemo, useState} from 'react';
import {GALLERY_ITEMS, type GalleryItem} from '../data/siteData';
import {SafeImage} from './SafeImage';

interface GallerySectionProps {
  onRequestSimilar: (categoryTitle: string) => void;
}

const CATEGORIES: Array<'Todos' | GalleryItem['category']> = [
  'Todos',
  'Deportivos y Aero',
  'Suspensión y Llantas',
  'Camper y Autocaravanas',
  'Importación', 'Frenada',
];

export function GallerySection({onRequestSimilar}: GallerySectionProps) {
  const [activeCategory, setActiveCategory] = useState<'Todos' | GalleryItem['category']>('Todos');
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'Todos') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const handleRequestFromModal = (item: GalleryItem) => {
    const mappedService =
      item.category === 'Camper y Autocaravanas'
        ? 'Homologación de autocaravanas y camper'
        : item.category === 'Importación'
          ? 'Ficha técnica reducida (express en 4 h)'
          : 'Homologación de reformas de vehículos';

    setSelectedItem(null);
    onRequestSimilar(mappedService);
    const el = document.getElementById('presupuesto');
    if (el) el.scrollIntoView({behavior: 'smooth'});
  };

  return (
    <section id="galeria" className="bg-slate-50 py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-wide text-blue-700">
              Galería de trabajos y proyectos
            </p>
            <h2 className="mt-2 text-balance text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Vehículos modificados, camperizaciones e importaciones
            </h2>
          </div>

          {/* Filtros interactivos por categoría */}
          <div
            role="tablist"
            aria-label="Filtrar trabajos por categoría"
            className="flex flex-wrap items-center gap-1.5 rounded-lg border border-slate-200 bg-white p-1"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`min-h-[38px] shrink-0 cursor-pointer whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-blue-600 ${
                    isActive
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col overflow-hidden rounded-xl border border-slate-200 bg-white transition-shadow duration-200 hover:shadow-md"
            >
              <button
                type="button"
                onClick={() => setSelectedItem(item)}
                className="relative aspect-[4/3] w-full cursor-pointer overflow-hidden bg-slate-900 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                aria-label={`Ampliar imagen: ${item.title}`}
              >
                <SafeImage
                  src={item.image}
                  alt={item.imageAlt}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
                <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-md bg-slate-950/80 px-2.5 py-1 text-xs font-medium text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Ampliar</span>
                </span>
              </button>

              <div className="flex flex-1 flex-col p-5">
                <p className="text-xs font-semibold text-blue-700">{item.category}</p>
                <h3 className="mt-1.5 text-base font-bold leading-snug text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
                <p className="mt-4 border-t border-slate-100 pt-3 text-xs font-medium text-slate-500">
                  {item.scopeSummary}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Modal lightbox de detalle */}
      {selectedItem && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-modal-title"
          onClick={() => setSelectedItem(null)}
        >
          <div
            className="w-full max-w-3xl overflow-hidden rounded-xl border border-slate-800 bg-[#0E1729] text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-slate-800 px-5 py-4">
              <div>
                <p className="text-xs font-semibold text-blue-400">{selectedItem.category}</p>
                <h3 id="gallery-modal-title" className="text-lg font-bold text-white">
                  {selectedItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Cerrar vista ampliada"
                className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg text-slate-300 transition-colors hover:bg-slate-800 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="aspect-[16/10] w-full bg-slate-950">
              <SafeImage
                src={selectedItem.image}
                alt={selectedItem.imageAlt}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center">
              <div>
                <p className="text-sm text-slate-200">{selectedItem.description}</p>
                <p className="mt-1.5 text-xs font-medium text-slate-400">
                  {selectedItem.scopeSummary}
                </p>
              </div>
              <button
                type="button"
                onClick={() => handleRequestFromModal(selectedItem)}
                className="inline-flex min-h-[44px] shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-500"
              >
                <span>Solicitar presupuesto similar</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
