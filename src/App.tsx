import { useEffect, useState } from 'react';
import './index.css';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';
import { BloomStory } from './components/sections/BloomStory';
import { Creations } from './components/sections/Creations';
import { PickYourBloom } from './components/sections/PickYourBloom';
import { Maker } from './components/sections/Maker';
import { CustomCreations } from './components/sections/CustomCreations';
import { InstagramGallery } from './components/sections/InstagramGallery';
import { FinalCTA } from './components/sections/FinalCTA';
import { DeveloperShowcase } from './components/sections/DeveloperShowcase';
import { SplineFlower } from './components/3d/SplineFlower';

/**
 * Bloom With Me — Main App
 *
 * Section order and data attributes are designed for future integration:
 *   - GSAP ScrollTrigger (data-section attributes on each section)
 *   - Framer Motion scroll-linked animations
 */
function App() {
  // Load the 3D bee only on suitable devices
  const [showBee, setShowBee] = useState(false);

  useEffect(() => {
    const media = window.matchMedia(
      '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'
    );

    const update = () => setShowBee(media.matches);

    update();
    media.addEventListener('change', update);

    return () => media.removeEventListener('change', update);
  }, []);

  return (
    <div className="relative">
      
      {/* 🐝✨ THE FULL-SCREEN BEE OVERLAY 
          This layer sits on top of the entire website. It is completely invisible to clicks 
          (pointer-events-none), but the SplineFlower component catches your real mouse 
          movements and makes the 3D bee follow you all the way down the page!
      */}
      <div className="fixed inset-0 z-50 pointer-events-none overflow-hidden">
        {showBee && <SplineFlower mode="bee-overlay" />}
      </div>

      {/* Navigation */}
      <Navbar />

      {/* Page sections */}
      <main>
        {/* Section 01 — Hero */}
        <Hero />

        {/* Section 02 — The Blooming Story */}
        <BloomStory />

        {/* Section 03 — Creations */}
        <Creations />

        {/* Section 04 — Pick Your Bloom */}
        <PickYourBloom />

        {/* Section 05 — The Maker */}
        <Maker />

        {/* Section 06 — Custom Creations */}
        <CustomCreations />

        {/* Section 07 — Instagram Gallery */}
        <InstagramGallery />

        {/* Section 08 — Final CTA */}
        <FinalCTA />

        {/* Section 09 - Developer Showcase */}
        <DeveloperShowcase />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;

