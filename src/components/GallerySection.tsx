import {ArrowRight, ChevronLeft, ChevronRight, Maximize2, X} from 'lucide-react';
import {useMemo, useRef, useState} from 'react';
import {GALLERY_ITEMS, type GalleryItem} from '../data/siteData';
import {SafeImage} from './SafeImage';

interface GallerySectionProps {
  onRequestSimilar: (categoryTitle: string) => void;
}

const CAROUSEL_IMAGES = [
  '/assets/clientes/mercedes-amg-trasera-vector-plus.jpg',
  '/assets/clientes/cupra-trasera-vector-plus.jpg',
  '/assets/clientes/frenada-vector-plus.jpg',
  '/assets/clientes/frenada-pinza-vector-plus.jpg',
  '/assets/clientes/autocaravana-interior-vector-plus.jpg', '/assets/clientes/autocaravana-cocina-vector-plus.jpg',
];

export function GallerySection({onRequestSimilar}: GallerySectionProps) {
  const [activeIndex, setActiveIndex] = useState(0); const trackRef = useRef<HTMLDivElement>(null);
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const filteredItems = useMemo(() => {
    return GALLERY_ITEMS.filter((item) => CAROUSEL_IMAGES.includes(item.image)).sort((a, b) => CAROUSEL_IMAGES.indexOf(a.image) - CAROUSEL_IMAGES.indexOf(b.image));
    
  }, []);

  const scrollToIndex = (index: number) => { const track = trackRef.current; if (!track) return; const card = track.children[index] as HTMLElement | undefined; if (card) track.scrollTo({left: card.offsetLeft - track.offsetLeft, behavior: 'smooth'}); }; const handleScroll = () => { const track = trackRef.current; if (!track) return; const center = track.scrollLeft + track.clientWidth / 2; let best = 0; let bestDistance = Infinity; Array.from(track.children).forEach((child, index) => { const el = child as HTMLElement; const distance = Math.abs(el.offsetLeft - track.offsetLeft + el.clientWidth / 2 - center); if (distance < bestDistance) { bestDistance = distance; best = index; } }); setActiveIndex(best); }; const handleRequestFromModal = (item: GalleryItem) => {
    const handleScroll = () => { const track = trackRef.current; if (!track) return; const center = track.scrollLeft + track.clientWidth / 2; let best = 0; let bestDistance = Infinity; Array.from(track.children).forEach((child, index) => { const el = child as HTMLElement; const distance = Math.abs(el.offsetLeft - track.offsetLeft + el.clientWidth / 2 - center); if (distance < bestDistance) { bestDistance = distance; best = index; } }); setActiveIndex(best); }; const handleRequestFromModal = (item: GalleryItem) => { const mappedService =
      const handleRequestFromModal = (item: GalleryItem) => { const mappedService = item.category === 'Camper y Autocaravanas'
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
              Trabajos de clientes
            </p>
            <h2 className="mt-2 text-balance text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Ejemplos reales
            </h2>
          </div>

        </div>

        <div ref={trackRef} onScroll={handleScroll} className="mt-10 flex snap-x snap-mandatory gap-6 overflow-x-auto scroll-smooth pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              className="group flex w-[85%] shrink-0 snap-center flex-col overflow-hidden sm:w-[60%] lg:w-[40%] rounded-xl border border-slate-200 bg-white transition-shadow duration-200 hover:shadow-md"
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
                  className="h-full w-full object-contain bg-slate-900"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent opacity-0 transition-opacity duration-200 group-hover:opacity-100" />
                <span className="absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-md bg-slate-950/80 px-2.5 py-1 text-xs font-medium text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                  <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Ampliar</span>
                </span>
              </button>

              <div className="flex flex-1 flex-col p-5">
                
                <h3 className="mt-1.5 text-base font-bold leading-snug text-slate-900">
                  {item.title}
                </h3>
                <p className="hidden">
                  {item.description}
                </p>
                <p className="hidden">
                  {item.scopeSummary}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>

      <div className="mt-4 flex items-center justify-center gap-3"><button type="button" aria-label="Foto anterior" onClick={() => scrollToIndex(Math.max(0, activeIndex - 1))} className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700"><ChevronLeft className="h-5 w-5" /></button>{/* {filteredItems.map((item, index) => (<button key={item.id} type="button" aria-label={`Ir a la foto ${index + 1}: ${item.title}`} onClick={() => scrollToIndex(index)} className={index === activeIndex ? 'h-2.5 w-8 rounded-full bg-blue-700 transition-all' : 'h-2.5 w-2.5 rounded-full bg-slate-300 transition-all'} />))} */}<button type="button" aria-label="Foto siguiente" onClick={() => scrollToIndex(Math.min(filteredItems.length - 1, activeIndex + 1))} className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-300 bg-white text-slate-700"><ChevronRight className="h-5 w-5" /></button></div>{/* Modal lightbox de detalle */}
      {selectedItem && (
        <div
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-modal-title"
          onClick={() => setSelectedItem(null)}
        >
          <div
            <div className="w-full max-w-3xl overflow-hidden rounded-xl border border-slate-800 bg-[#0E1729] text-white shadow-2xl"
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
                className="h-full w-full object-contain bg-slate-900"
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
