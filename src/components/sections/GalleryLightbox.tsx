import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';

interface GalleryItem {
  image: string;
  alt: string;
}

interface GalleryLightboxProps {
  items: GalleryItem[];
  index: number;
  onChange: (index: number) => void;
  onClose: () => void;
}

export function GalleryLightbox({
  items,
  index,
  onChange,
  onClose,
}: GalleryLightboxProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const item = items[index];

  const previous = () =>
    onChange((index - 1 + items.length) % items.length);

  const next = () =>
    onChange((index + 1) % items.length);

  useEffect(() => {
    const dialog = dialogRef.current;
    const previousOverflow = document.body.style.overflow;

    dialog?.showModal();
    document.body.style.overflow = 'hidden';

    return () => {
      dialog?.close();
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-label="Gallery photo preview"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft') {
          event.preventDefault();
          previous();
        }
        if (event.key === 'ArrowRight') {
          event.preventDefault();
          next();
        }
      }}
      className="fixed inset-0 m-auto w-[94vw] max-w-5xl max-h-[94dvh] overflow-y-auto rounded-3xl border-0 bg-[#FFF9EF] p-3 sm:p-6 shadow-2xl backdrop:bg-[#251509]/85 backdrop:backdrop-blur-md"
    >
      {/* Header */}
      <div className="flex items-center justify-between gap-4 mb-4">
        <div>
          <p className="font-handwritten text-xl text-rose-dark">
            Little moments, handmade with love
          </p>
          <p aria-live="polite" className="text-xs text-chocolate-light mt-1">
            Photo {index + 1} of {items.length}
          </p>
        </div>

        <button
          type="button"
          autoFocus
          onClick={onClose}
          aria-label="Close gallery"
          className="shrink-0 w-10 h-10 rounded-full bg-white border border-rose/20 flex items-center justify-center text-chocolate hover:bg-petal transition-colors"
        >
          <X size={20} />
        </button>
      </div>

      {/* Main photo */}
      <div className="relative rounded-2xl overflow-hidden bg-[#F5EADB]">
        <img
          key={item.image}
          src={item.image}
          alt={item.alt}
          className="w-full h-[45dvh] sm:h-[55dvh] object-contain"
        />

        <button
          type="button"
          onClick={previous}
          aria-label="Previous photo"
          className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/90 shadow-lg flex items-center justify-center text-chocolate hover:bg-petal transition-colors"
        >
          <ChevronLeft size={24} />
        </button>

        <button
          type="button"
          onClick={next}
          aria-label="Next photo"
          className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-white/90 shadow-lg flex items-center justify-center text-chocolate hover:bg-petal transition-colors"
        >
          <ChevronRight size={24} />
        </button>
      </div>

      <p className="text-center font-display text-lg text-chocolate mt-4">
        {item.alt}
      </p>

      {/* Thumbnail navigation */}
      <div className="flex justify-center gap-2 sm:gap-3 mt-4 overflow-x-auto p-2">
        {items.map((photo, photoIndex) => (
          <button
            key={photo.image}
            type="button"
            aria-label={`View ${photo.alt}`}
            aria-pressed={photoIndex === index}
            onClick={() => onChange(photoIndex)}
            className={`shrink-0 w-12 h-12 sm:w-16 sm:h-16 rounded-xl overflow-hidden border-2 transition-all ${
              photoIndex === index
                ? 'border-rose ring-2 ring-rose/30'
                : 'border-transparent opacity-60 hover:opacity-100'
            }`}
          >
            <img
              src={photo.image}
              alt=""
              className="w-full h-full object-cover"
            />
          </button>
        ))}
      </div>
    </dialog>
  );
}