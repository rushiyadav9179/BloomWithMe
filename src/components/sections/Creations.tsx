import { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { PRODUCTS, CATEGORIES } from '../../lib/constants';
import type { Category } from '../../lib/constants';
import { CreationCard } from './CreationCard';
import { DotPattern, TinyFlower } from '../doodles/Doodles';

export function Creations() {
  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  const query = searchQuery.trim().toLowerCase();

  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesCategory =
      activeCategory === 'All' || product.category === activeCategory;

    const searchableText = [
      product.name,
      product.category,
      product.description,
      ...product.tags,
    ].join(' ').toLowerCase();

    return matchesCategory && searchableText.includes(query);
  });


  return (
    <section
      id="creations"
      data-section="creations"
      ref={ref}
      className="relative py-24 lg:py-32 overflow-hidden"
      style={{ background: 'linear-gradient(180deg, #FFF9EF 0%, #FFF0F5 55%, #FFF9EF 100%)' }}
    >
      {/* Subtle background bloom */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[70vw] h-64 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at center, #fde68a22 0%, transparent 70%)' }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Header */}
        <motion.div
          className="text-center mb-12 lg:mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9 }}
        >
          <span
            className="inline-block font-handwritten text-lg text-[#7a9e7e] mb-3"
            style={{ fontFamily: "'Dancing Script', cursive" }}
          >
            every piece is one of a kind
          </span>
          <h2
            className="text-4xl md:text-5xl lg:text-6xl text-[#4a2c0a] leading-tight"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            The{' '}
            <em className="italic text-rose-dark">Creations</em>
          </h2>
          <DotPattern className="mx-auto mt-5" color="#f4c430" />
        </motion.div>

                {/* Product search */}
        <div className="max-w-md mx-auto mb-6">
          <div className="flex items-center gap-3 bg-white rounded-full border border-rose/30 shadow-sm px-5 py-3 focus-within:border-rose focus-within:ring-2 focus-within:ring-rose/20 transition-all duration-200">
            <input
              type="text"
              aria-label="Search creations"
              placeholder="Find your perfect bloom..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full min-w-0 bg-transparent text-sm text-chocolate !outline-none !ring-0 border-0 placeholder:text-chocolate-light/60"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="text-xs font-semibold text-rose-dark"
              >
                Clear
              </button>
            )}
          </div>
        </div>
{/* Category tabs */}
        <motion.div
          className="flex flex-wrap gap-2 justify-center mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              aria-pressed={activeCategory === cat}
              className={`relative font-sans text-sm font-medium px-5 py-2.5 rounded-full border-2 transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-petal text-chocolate border-rose shadow-sm'
                  : 'bg-white text-chocolate-light border-sunflower/40 hover:border-rose hover:bg-petal/20'
              }`}
            >
              {cat}
              {activeCategory === cat && (
                <motion.div
                  className="absolute -top-1.5 -right-1.5"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 400 }}
                >
                  <TinyFlower size={14} petalColor="#f4c430" centerColor="#4a2c0a" />
                </motion.div>
              )}
            </button>
          ))}
        </motion.div>

        {/* Product grid — editorial masonry style */}
                {/* Product results */}
        <p aria-live="polite" className="text-center text-sm text-chocolate-light mb-8">
          {filteredProducts.length} {filteredProducts.length === 1 ? 'creation' : 'creations'} found
        </p>

        {filteredProducts.length === 0 && (
          <div className="bloom-card max-w-lg mx-auto text-center p-10">
            <h3 className="font-display text-2xl text-chocolate mb-3">
              No blooms found
            </h3>
            <p className="text-sm text-chocolate-light mb-5">
              Try another search or explore our custom creations.
            </p>
            <button
              type="button"
              className="bloom-button"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('All');
              }}
            >
              Explore All Creations
            </button>
          </div>
        )}
<AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 lg:gap-7"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5 }}
          >
            {filteredProducts.map((product, i) => (
              <CreationCard key={product.id} product={product} index={i} />
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Bottom CTA */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.6 }}
        >
          <p
            className="font-handwritten text-xl text-[#7c4a1e] mb-4"
            style={{ fontFamily: "'Dancing Script', cursive" }}
          >
            don't see what you're looking for?
          </p>
          <a
            href="#custom"
            className="inline-flex items-center gap-2 bg-[#f4c430] text-[#4a2c0a] font-sans font-medium px-8 py-3.5 rounded-full hover:bg-[#f97316] hover:text-white transition-all duration-300 hover:scale-105"
          >
            <TinyFlower size={16} petalColor="#4a2c0a" centerColor="#f4c430" />
            Request a Custom Creation
          </a>
        </motion.div>
      </div>
    </section>
  );
}
