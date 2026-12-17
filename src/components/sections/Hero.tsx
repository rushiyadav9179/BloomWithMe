import { useVisibleAnimation } from '../../hooks/useVisibleAnimation';
import { motion } from 'framer-motion';
import { StarDoodle, HeartDoodle, TinyFlower, DaisyDoodle, ThreadLine, HandDrawnArrow } from '../doodles/Doodles';

// Floating doodle elements
const floatingElements = [
  { component: 'star', x: '8%', y: '18%', size: 18, color: '#f4c430', delay: 0, duration: 5 },
  { component: 'heart', x: '88%', y: '22%', size: 20, color: '#F9B8CE', delay: 0.5, duration: 6 },
  { component: 'flower', x: '5%', y: '55%', size: 32, delay: 0.8, duration: 7, petalColor: '#F9B8CE', centerColor: '#7c4a1e' },
  { component: 'star', x: '92%', y: '60%', size: 14, color: '#f97316', delay: 1.2, duration: 4.5 },
  { component: 'daisy', x: '15%', y: '78%', size: 26, delay: 0.3, duration: 6.5, petalColor: '#fff', centerColor: '#f4c430' },
  { component: 'heart', x: '80%', y: '75%', size: 16, color: '#f4c430', delay: 0.9, duration: 5.5 },
  { component: 'star', x: '75%', y: '10%', size: 22, color: '#F9B8CE', delay: 1.5, duration: 7 },
  { component: 'flower', x: '92%', y: '38%', size: 22, delay: 0.6, duration: 5, petalColor: '#f4c430', centerColor: '#4a2c0a' },
];

function FloatingEl({ el, animationsEnabled }: { el: typeof floatingElements[0]; animationsEnabled: boolean }) {
  return (
    <motion.div
      className="absolute pointer-events-none select-none"
      style={{ left: el.x, top: el.y }}
      animate={animationsEnabled ? {
        y: [0, -14, -6, -14, 0],
        rotate: [0, 4, -2, 4, 0],
      } : { x: 0, y: 0, rotate: 0, scale: 1, opacity: 1 }}
      transition={{
        duration: el.duration,
        repeat: animationsEnabled ? Infinity : 0,
        delay: el.delay,
        ease: 'easeInOut',
      }}
    >
      {el.component === 'star' && <StarDoodle size={el.size} color={el.color} />}
      {el.component === 'heart' && <HeartDoodle size={el.size} color={el.color} />}
      {el.component === 'flower' && (
        <TinyFlower size={el.size} petalColor={(el as any).petalColor} centerColor={(el as any).centerColor} />
      )}
      {el.component === 'daisy' && (
        <DaisyDoodle size={el.size} petalColor={(el as any).petalColor} centerColor={(el as any).centerColor} />
      )}
    </motion.div>
  );
}

export function Hero() {
  const { animationRef, animationsEnabled } = useVisibleAnimation();
  return (
    <section ref={animationRef}
      id="hero"
      data-section="hero"
      className="relative min-h-svh flex items-center justify-center overflow-hidden bloom-background"
    >
      {/* Soft organic blob backgrounds */}
      <div
        className="absolute top-[-10%] left-[-5%] w-[50vw] h-[50vw] rounded-full opacity-50 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #FFE58F 0%, transparent 70%)' }}
      />
      <div
        className="absolute bottom-[-10%] right-[-5%] w-[40vw] h-[40vw] rounded-full opacity-45 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #F9B8CE 0%, transparent 70%)' }}
      />
      <div
        className="absolute top-[30%] right-[10%] w-[25vw] h-[25vw] rounded-full opacity-15 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #a8c5ab 0%, transparent 70%)' }}
      />

      {/* Floating decorative elements */}
      {floatingElements.map((el, i) => (
        <FloatingEl key={i} el={el} animationsEnabled={animationsEnabled} />
      ))}

      {/* Main content grid */}
      <div className="relative z-10 bloom-container px-2 sm:px-6 pt-28 lg:pt-32 pb-20">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-center lg:min-h-[65vh]">

          {/* Left — Text */}
          <div className="flex flex-col min-w-0 gap-5 lg:gap-7 order-2 lg:order-1 text-center lg:text-left">

            {/* Handwritten label */}
            <motion.div
              className="flex items-center justify-center lg:justify-start gap-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <ThreadLine width={60} color="#7a9e7e" />
              <span
                className="font-handwritten text-lg text-[#7a9e7e]"
                style={{ fontFamily: "'Dancing Script', cursive" }}
              >
                handmade with love ✨
              </span>
            </motion.div>

            {/* Main headline */}
            <motion.h1
              className="text-[clamp(2.5rem,4.6vw,4.75rem)] leading-[1.12] tracking-tight text-chocolate text-balance"
              style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              Bloom{' '}
              <em className="text-rose-dark italic">the way</em>
              <br />
              you're meant to.
            </motion.h1>

            {/* Sub-text */}
            <motion.p
              className="font-sans text-base lg:text-lg text-chocolate-light max-w-lg mx-auto lg:mx-0 leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.55 }}
            >
              Every creation is crafted by hand — one stitch, one petal, one moment at a time.{' '}
              <span
                className="font-handwritten text-[#f97316]"
                style={{ fontFamily: "'Dancing Script', cursive" }}
              >
                No two pieces are ever the same.
              </span>
            </motion.p>

            {/* CTAs */}
            <motion.div
              className="flex flex-wrap justify-center lg:justify-start gap-3"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
            >
              <a
                href="#creations"
                className="bloom-button group relative bg-butter border border-sunflower/40 shadow-md overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Explore Creations
                  <TinyFlower size={16} petalColor="#f4c430" centerColor="#4a2c0a" className="group-hover:animate-[wiggle_0.4s_ease]" />
                </span>
              </a>
              <a
                href="#maker"
                className="bloom-button bloom-button-pink border border-rose/30"
              >
                Meet the Maker
              </a>
            </motion.div>

            {/* Stats row */}
            <motion.div
              className="flex justify-center lg:justify-start flex-wrap gap-6 lg:gap-8 pt-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.9 }}
            >
              {[
                { num: '100%', label: 'Handmade' },
                { num: '∞', label: 'Made with love' },
                { num: '🇮🇳', label: 'India-made' },
              ].map((s) => (
                <div key={s.label} className="flex flex-col">
                  <span
                    className="text-2xl font-medium text-[#f97316]"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {s.num}
                  </span>
                  <span className="font-sans text-xs text-[#7c4a1e] mt-0.5">{s.label}</span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — Product showcase / 3D mount area */}
          <motion.div
            className="relative flex items-center justify-center order-1 lg:order-2"
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            {/*
              ╔═══════════════════════════════════╗
              ║   3D MOUNT POINT                  ║
              ║   data-3d-mount="hero-flower"     ║
              ║   Future: Three.js / R3F flower   ║
              ╚═══════════════════════════════════╝
            */}
            <div
              data-3d-mount="hero-flower"
              className="relative w-full max-w-[520px] aspect-square"
            >
              {/* Decorative circle bg (visible behind 3D) */}
              <div className="absolute inset-0 rounded-full bg-[#FFE58F]/20 border-2 border-[#f4c430]/25 pointer-events-none" />
              <div className="absolute inset-6 rounded-full bg-[#FFF9EF]/40 border border-[#f4c430]/15 pointer-events-none" />

              {/* Hero handmade bouquet */}
              <motion.img
                loading="eager"
                fetchPriority="high"
                decoding="async"
                src={`${import.meta.env.BASE_URL}images/hero-bouquet.webp`}
                alt="Handmade crochet sunflower bouquet"
                className="absolute inset-0 z-10 w-full h-full object-contain p-5"
                initial={{ opacity: 0, scale: 0.85, y: 20 }}
                animate={{ opacity: 1, scale: 1.08, y: 0 }}
                transition={{
                  duration: 1.2,
                  delay: 0.3,
                  ease: [0.16, 1, 0.3, 1],
                }}
              />

              {/* Handwritten annotation — top left */}
              <motion.div
                className="absolute -top-4 -left-4 sm:-top-6 sm:-left-8 flex flex-col items-center z-20 pointer-events-none"
                animate={animationsEnabled ? { rotate: [-3, 3, -3] } : { x: 0, y: 0, rotate: 0, scale: 1, opacity: 1 }}
                transition={{ duration: 4, repeat: animationsEnabled ? Infinity : 0, ease: 'easeInOut' }}
              >
                <span
                  className="text-sm text-[#7a9e7e] bg-white/80 px-3 py-1 rounded-full border border-[#7a9e7e]/30 shadow-sm"
                  style={{ fontFamily: "'Dancing Script', cursive" }}
                >
                  each petal, by hand 🌻
                </span>
              </motion.div>

              {/* Handwritten annotation — bottom right */}
              <motion.div
                className="absolute -bottom-4 -right-4 sm:-bottom-4 sm:-right-6 z-20 pointer-events-none"
                animate={animationsEnabled ? { y: [0, -6, 0] } : { x: 0, y: 0, rotate: 0, scale: 1, opacity: 1 }}
                transition={{ duration: 3, repeat: animationsEnabled ? Infinity : 0, ease: 'easeInOut', delay: 1 }}
              >
                <span
                  className="text-sm text-[#f97316] bg-[#FFE58F]/80 px-3 py-1 rounded-full border border-[#f97316]/20 shadow-sm"
                  style={{ fontFamily: "'Dancing Script', cursive" }}
                >
                  made with yarn & love ✨
                </span>
              </motion.div>

              {/* Floating tiny decorations around circle */}
              <motion.div
                className="absolute -top-3 right-8 z-20 pointer-events-none"
                animate={animationsEnabled ? { rotate: 360 } : { x: 0, y: 0, rotate: 0, scale: 1, opacity: 1 }}
                transition={{ duration: 20, repeat: animationsEnabled ? Infinity : 0, ease: 'linear' }}
              >
                <StarDoodle size={20} color="#f4c430" />
              </motion.div>
              <motion.div
                className="absolute bottom-6 -left-4 z-20 pointer-events-none"
                animate={animationsEnabled ? { scale: [1, 1.3, 1] } : { x: 0, y: 0, rotate: 0, scale: 1, opacity: 1 }}
                transition={{ duration: 2.5, repeat: animationsEnabled ? Infinity : 0, ease: 'easeInOut' }}
              >
                <HeartDoodle size={18} color="#F9B8CE" />
              </motion.div>
            </div>

            {/* Brand name annotation */}
            <motion.div
              className="absolute bottom-0 right-0 md:right-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2 }}
            >
              <span
                className="font-handwritten text-base text-[#7c4a1e]/60"
                style={{ fontFamily: "'Dancing Script', cursive" }}
              >
                @bloomwithme22
              </span>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-2 left-1/2 -translate-x-1/2 hidden lg:flex flex-col items-center gap-2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          <span
            className="font-handwritten text-sm text-[#7c4a1e]/60"
            style={{ fontFamily: "'Dancing Script', cursive" }}
          >
            scroll to explore
          </span>
          <motion.div
            animate={animationsEnabled ? { y: [0, 8, 0] } : { x: 0, y: 0, rotate: 0, scale: 1, opacity: 1 }}
            transition={{ duration: 1.5, repeat: animationsEnabled ? Infinity : 0, ease: 'easeInOut' }}
          >
            <HandDrawnArrow size={32} color="#7c4a1e" direction="down" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

