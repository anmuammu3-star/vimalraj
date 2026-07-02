import { useState, useEffect, useCallback } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '../utils';

interface ProjectGalleryProps {
  images: string[];
  className?: string;
}

export default function ProjectGallery({
  images,
  className,
}: ProjectGalleryProps) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const open = (i: number) => setLightboxIndex(i);
  const close = () => setLightboxIndex(null);

  const goNext = useCallback(() => {
    setLightboxIndex((prev) =>
      prev !== null ? (prev + 1) % images.length : null,
    );
  }, [images.length]);

  const goPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev !== null ? (prev - 1 + images.length) % images.length : null,
    );
  }, [images.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [lightboxIndex, goNext, goPrev]);

  return (
    <>
      <div
        className={cn(
          'columns-2 md:columns-3 gap-3 [&>div]:break-inside-avoid [&>div]:mb-3',
          className,
        )}
      >
        {images.map((src, i) => (
          <div key={i}>
            <button
              onClick={() => open(i)}
              className="w-full rounded-xl overflow-hidden border border-surface-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
            >
              <img
                src={src}
                alt={`Gallery image ${i + 1}`}
                className="w-full object-cover hover:scale-105 transition-transform duration-300"
                loading="lazy"
              />
            </button>
          </div>
        ))}
      </div>

      <div
        className={cn(
          'fixed inset-0 z-[60] flex items-center justify-center bg-surface-950/90 transition-opacity duration-300',
          lightboxIndex !== null
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none',
        )}
        onClick={close}
      >
        <button
          onClick={close}
          className="absolute top-4 right-4 p-2 rounded-lg text-white hover:bg-white/10 transition-colors"
          aria-label="Close lightbox"
        >
          <X size={24} />
        </button>

        {images.length > 1 && (
          <>
            <button
              onClick={(e) => {
                e.stopPropagation();
                goPrev();
              }}
              className="absolute left-4 p-2 rounded-lg text-white hover:bg-white/10 transition-colors"
              aria-label="Previous image"
            >
              <ChevronLeft size={28} />
            </button>
            <button
              onClick={(e) => {
                e.stopPropagation();
                goNext();
              }}
              className="absolute right-4 p-2 rounded-lg text-white hover:bg-white/10 transition-colors"
              aria-label="Next image"
            >
              <ChevronRight size={28} />
            </button>
          </>
        )}

        {lightboxIndex !== null && (
          <img
            src={images[lightboxIndex]}
            alt={`Gallery image ${lightboxIndex + 1}`}
            className="max-w-[90vw] max-h-[85vh] rounded-xl object-contain"
            onClick={(e) => e.stopPropagation()}
          />
        )}
      </div>
    </>
  );
}
