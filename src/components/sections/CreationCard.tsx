import { LoadErrorBoundary } from '../common/LoadErrorBoundary';
import { motion, useInView } from 'framer-motion';
import { useRef, useState, lazy, Suspense } from 'react';
import type { Product } from '../../lib/constants';
import { StarDoodle, HeartDoodle, TinyFlower } from '../doodles/Doodles';
import { ShoppingBag } from 'lucide-react';

const ProductQuickView = lazy(() => import('./ProductQuickView').then(module => ({ default: module.ProductQuickView })));



interface CreationCardProps {
  product: Product;
  index: number;
}

export function CreationCard({ product, index }: CreationCardProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [showQuickView, setShowQuickView] = useState(false);
  const isInView = useInView(ref, { once: true, margin: '-60px' });

  // Rotate slightly based on index for editorial feel
  const rotations = [-0.5, 0.5, 0, 0.5, -0.5];
  const cardRotation = rotations[index % rotations.length] ?? 0;

  const sizeClasses = {
    small: 'row-span-1',
    medium: 'row-span-1',
    large: 'row-span-1',
  };

  return (
    <>
    <motion.div
      ref={ref}
      onClick={() => setShowQuickView(true)}
      className={`relative group h-full cursor-pointer ${sizeClasses[product.size]}`}
      initial={{ opacity: 0, y: 40, rotate: cardRotation - 2 }}
      animate={isInView ? { opacity: 1, y: 0, rotate: cardRotation } : {}}
      transition={{ duration: 0.8, delay: Math.min(index * 0.06, 0.3), ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ rotate: 0, y: -4, zIndex: 10 }}
    >
      {/* Hand-drawn frame border */}
      <div className="relative bg-white rounded-[24px] overflow-hidden shadow-md border border-rose/20 hover:shadow-xl transition-shadow duration-300 h-full flex flex-col">

        {/* Paper texture overlay */}
        <div className="absolute inset-0 pointer-events-none z-10 opacity-30"
          style={{
            backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 30px, rgba(244,196,48,0.05) 30px, rgba(244,196,48,0.05) 31px)',
          }}
        />

        {/* Image area */}
        <div
          className={`relative overflow-hidden bg-ivory ${
            product.size === 'large' ? 'aspect-[5/4]' : 'aspect-[5/4]'
          }`}
        >
          <button
            type="button"
            onClick={() => setShowQuickView(true)}
            aria-label={`View details for ${product.name}`}
            className="block w-full h-full cursor-zoom-in"
          >
          <motion.img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
            whileHover={{ scale: 1.08 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            loading="lazy"
                decoding="async"
          />
          </button>

          {/* Category badge */}
          <div className="absolute top-3 left-3 z-20">
            <span
              className="text-xs font-sans font-medium bg-butter text-chocolate px-2 py-1 rounded-full border border-[#f4c430]/40"
            >
              {product.category}
            </span>
          </div>

          {/* Doodle that appears on hover */}
          <motion.div
            className="absolute top-2 right-2 z-30"
            initial={{ scale: 0, rotate: -20 }}
            whileHover={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 400, damping: 15 }}
          >
            <HeartDoodle size={18} color="#f9a8c9" />
          </motion.div>
        </div>

        {/* Card body */}
        <div className="p-5 relative flex flex-col flex-1">
          {/* Decorative corner star */}
          <div className="absolute top-3 right-3">
            <StarDoodle size={12} color="#f4c430" />
          </div>

          {/* Handwritten product label */}
          <span
            className="block text-xs text-rose-dark font-handwritten mb-1"
            style={{ fontFamily: "'Dancing Script', cursive" }}
          >
            handmade · {product.tags[0]}
          </span>

          <h3
            className="font-display text-xl font-medium text-[#4a2c0a] leading-tight mb-2"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {product.name}
          </h3>
          <p className="font-sans text-sm text-[#7c4a1e] leading-relaxed line-clamp-2 min-h-10">
            {product.description}
          </p>

          {/* Price + tiny flower */}
          <div className="flex items-center justify-between mt-auto pt-4 border-t border-rose/20">
            <span
              className="font-sans text-base font-semibold text-rose-dark"
              style={{ fontFamily: "'Dancing Script', cursive" }}
            >
              {product.priceRange}
            </span>
            <TinyFlower size={18} petalColor="#f4c430" centerColor="#4a2c0a" />
          </div>
          {/* Accessible order button for desktop and mobile */}
          <a
            href="https://instagram.com/bloomwithme22"
            onClick={(event) => event.stopPropagation()}
            target="_blank"
            rel="noopener noreferrer"
            className="bloom-button w-full mt-4 text-sm border border-sunflower/30"
            aria-label={`Order ${product.name} on Instagram`}
          >
            <ShoppingBag size={16} />
            Order Now
          </a>

        </div>
      </div>
    </motion.div>

    {showQuickView && (
      <LoadErrorBoundary><Suspense fallback={<div role="status" className="fixed bottom-6 right-6 z-[100] rounded-full bg-[#fff9ef] border border-[#f9b8ce] px-5 py-3 text-sm text-[#4a2c0a] shadow-lg">Loading...</div>}>
<ProductQuickView
        product={product}
        onClose={() => setShowQuickView(false)}
      />
</Suspense></LoadErrorBoundary>
    )}
    </>
  );
}