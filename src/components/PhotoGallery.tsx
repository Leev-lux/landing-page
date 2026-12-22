import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Grid2X2, X } from 'lucide-react';
import { listingPhoto, listingSrcSet } from '../data/listings';

interface Props {
  airbnbId: string;
  photos: string[];
  name: string;
  lang: 'es' | 'en';
}

/** Photo mosaic for an apartment, with a full-screen viewer (keyboard: ← → Esc). */
export function PhotoGallery({ airbnbId, photos, name, lang }: Props) {
  const [open, setOpen] = useState<number | null>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const es = lang === 'es';
  const alt = (i: number) => (es ? `${name}, foto ${i + 1} de ${photos.length}` : `${name}, photo ${i + 1} of ${photos.length}`);

  const show = (i: number) => {
    opener.current = document.activeElement as HTMLElement;
    setOpen(i);
  };
  const close = useCallback(() => {
    setOpen(null);
    opener.current?.focus();
  }, []);
  const step = useCallback((d: number) => setOpen((i) => (i === null ? i : (i + d + photos.length) % photos.length)), [photos.length]);

  useEffect(() => {
    if (open === null) return;
    closeBtn.current?.focus();
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') step(1);
      if (e.key === 'ArrowLeft') step(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, close, step]);

  if (photos.length === 0) return null;

  return (
    <>
      {/* Phones: swipeable strip. Larger screens: mosaic. */}
      <div className="-mx-5 flex snap-x snap-mandatory gap-2 overflow-x-auto px-5 pb-1 sm:hidden" aria-label={es ? 'Fotos' : 'Photos'}>
        {photos.map((p, i) => (
          <button
            key={p}
            type="button"
            onClick={() => show(i)}
            className="relative aspect-[4/3] w-[86%] shrink-0 snap-center overflow-hidden rounded-xl bg-beige/40"
            aria-label={es ? `Ampliar foto ${i + 1}` : `Enlarge photo ${i + 1}`}
          >
            <img
              src={listingPhoto(airbnbId, p, 720)}
              srcSet={listingSrcSet(airbnbId, p)}
              sizes="86vw"
              alt={alt(i)}
              loading={i === 0 ? 'eager' : 'lazy'}
              {...(i === 0 ? ({ fetchpriority: 'high' } as Record<string, string>) : {})}
              decoding="async"
              width={720}
              height={540}
              className="h-full w-full object-cover"
            />
            <span className="absolute bottom-2 right-2 rounded-full bg-charcoal/70 px-2 py-0.5 text-[11px] text-warm-white">
              {i + 1}/{photos.length}
            </span>
          </button>
        ))}
      </div>

      <div className="relative hidden h-[440px] grid-cols-4 grid-rows-2 gap-2 overflow-hidden rounded-2xl sm:grid lg:h-[520px]">
        {photos.slice(0, 5).map((p, i) => (
          <button
            key={p}
            type="button"
            onClick={() => show(i)}
            className={`group relative overflow-hidden bg-beige/40 focus-visible:outline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-gold ${
              i === 0 ? 'col-span-2 row-span-2' : ''
            }`}
            aria-label={es ? `Ampliar foto ${i + 1}` : `Enlarge photo ${i + 1}`}
          >
            <img
              src={listingPhoto(airbnbId, p, i === 0 ? 1200 : 720)}
              srcSet={listingSrcSet(airbnbId, p)}
              sizes={i === 0 ? '50vw' : '25vw'}
              alt={alt(i)}
              loading={i === 0 ? 'eager' : 'lazy'}
              {...(i === 0 ? ({ fetchpriority: 'high' } as Record<string, string>) : {})}
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
            />
          </button>
        ))}
        {photos.length > 1 && (
          <button
            type="button"
            onClick={() => show(0)}
            className="absolute bottom-4 right-4 inline-flex min-h-[40px] items-center gap-2 rounded-full border border-charcoal/15 bg-warm-white/95 px-4 text-sm font-medium text-charcoal shadow-sm hover:bg-warm-white"
          >
            <Grid2X2 size={15} aria-hidden="true" />
            {es ? `Ver las ${photos.length} fotos` : `See all ${photos.length} photos`}
          </button>
        )}
      </div>

      {open !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={es ? `Fotos de ${name}` : `Photos of ${name}`}
          className="fixed inset-0 z-[80] flex flex-col bg-charcoal/95 animate-fade-in"
          style={{ animationDuration: '200ms' }}
        >
          <div className="flex items-center justify-between px-4 py-3 text-warm-white sm:px-6">
            <p className="text-sm tabular-nums text-warm-white/80">
              {open + 1} / {photos.length}
            </p>
            <button
              ref={closeBtn}
              type="button"
              onClick={close}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full text-warm-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
              aria-label={es ? 'Cerrar' : 'Close'}
            >
              <X size={22} />
            </button>
          </div>
          <div className="relative flex flex-1 items-center justify-center px-2 pb-6 sm:px-16">
            <img
              key={photos[open]}
              src={listingPhoto(airbnbId, photos[open], 1440)}
              alt={alt(open)}
              className="max-h-full max-w-full rounded-lg object-contain"
            />
            {photos.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => step(-1)}
                  className="absolute left-2 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-warm-white/90 text-charcoal hover:bg-warm-white sm:left-4"
                  aria-label={es ? 'Foto anterior' : 'Previous photo'}
                >
                  <ChevronLeft size={22} />
                </button>
                <button
                  type="button"
                  onClick={() => step(1)}
                  className="absolute right-2 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-warm-white/90 text-charcoal hover:bg-warm-white sm:right-4"
                  aria-label={es ? 'Foto siguiente' : 'Next photo'}
                >
                  <ChevronRight size={22} />
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
}
