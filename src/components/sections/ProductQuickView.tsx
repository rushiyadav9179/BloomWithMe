import { useEffect, useRef, useState } from 'react';
import { X, ChevronLeft, ChevronRight, ShoppingBag } from 'lucide-react';
import { BRAND } from '../../lib/constants';
import type { Product } from '../../lib/constants';

interface ProductQuickViewProps {
  product: Product;
  onClose: () => void;
}

export function ProductQuickView({
  product,
  onClose,
}: ProductQuickViewProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [activeImage, setActiveImage] = useState(0);

  const images = Array.from(
    new Set([product.image, ...(product.images ?? [])])
  );

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const previousOverflow = document.body.style.overflow;

    dialog.showModal();
    document.body.style.overflow = 'hidden';

    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  const changeImage = (direction: number) => {
    setActiveImage((current) =>
      (current + direction + images.length) % images.length
    );
  };

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="product-dialog-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="fixed inset-0 m-auto w-[calc(100%-24px)] max-w-4xl max-h-[90dvh] overflow-y-auto rounded-[28px] bg-[#FFF9EF] p-0 shadow-2xl border border-rose/20 backdrop:bg-black/40 backdrop:backdrop-blur-sm"
    >
      <div className="relative grid md:grid-cols-2">

        {/* Close button */}
        <button
          type="button"
          autoFocus
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-4 right-4 z-20 flex items-center justify-center w-10 h-10 rounded-full bg-white shadow-md text-chocolate hover:bg-petal transition-colors"
        >
          <X size={20} />
        </button>

        {/* Product gallery */}
        <div className="p-4 sm:p-6 bg-[#FFF0F5]">
          <div className="relative aspect-square rounded-2xl overflow-hidden bg-white">
            <img
              src={images[activeImage]}
              alt={`${product.name} - photo ${activeImage + 1}`}
              className="w-full h-full object-contain"
            />

            {images.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => changeImage(-1)}
                  aria-label="Previous photo"
                  className="absolute left-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white shadow"
                >
                  <ChevronLeft size={20} />
                </button>

                <button
                  type="button"
                  onClick={() => changeImage(1)}
                  aria-label="Next photo"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-2 rounded-full bg-white shadow"
                >
                  <ChevronRight size={20} />
                </button>
              </>
            )}
          </div>

          {images.length > 1 && (
            <div className="flex gap-2 mt-4 overflow-x-auto">
              {images.map((image, index) => (
                <button
                  key={image}
                  type="button"
                  onClick={() => setActiveImage(index)}
                  aria-label={`View photo ${index + 1}`}
                  aria-pressed={activeImage === index}
                  className={`shrink-0 w-16 h-16 rounded-xl overflow-hidden border-2 ${
                    activeImage === index
                      ? 'border-rose-dark'
                      : 'border-transparent'
                  }`}
                >
                  <img
                    src={image}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Product information */}
        <div className="flex flex-col justify-center p-6 sm:p-10 gap-5">
          <span className="self-start px-3 py-1 rounded-full bg-butter text-chocolate text-xs">
            {product.category}
          </span>

          <span className="font-handwritten text-lg text-rose-dark">
            handmade with love
          </span>

          <h2
            id="product-dialog-title"
            className="font-display text-3xl lg:text-4xl text-chocolate leading-tight"
          >
            {product.name}
          </h2>

          <p className="text-chocolate-light leading-relaxed">
            {product.description}
          </p>

          <p className="text-2xl font-semibold text-rose-dark">
            {product.priceRange}
          </p>

          <div className="flex flex-wrap gap-2">
            {product.tags.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1 rounded-full bg-white border border-rose/20 text-xs text-chocolate-light"
              >
                {tag}
              </span>
            ))}
          </div>

          <a
            href={BRAND.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="bloom-button w-full mt-3"
          >
            <ShoppingBag size={18} />
            Order Now
          </a>

          <p className="text-center text-xs text-chocolate-light">
            Connect with us on Instagram to place your order.
          </p>
        </div>
      </div>
    </dialog>
  );
}