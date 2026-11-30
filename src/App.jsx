import React, { useState, lazy, Suspense } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SelectedWork from './components/SelectedWork';
import About from './components/About';
import Skills from './components/Skills';
import Certificates from './components/Certificates';
import Contact from './components/Contact';
import LightboxModal from './components/LightboxModal';
import ScrollSectionReveal from './components/ScrollSectionReveal';

// Lazy load the global 3D background canvas for zero main-thread blocking on initial load
const CinematicScrollCanvas = lazy(() => import('./components/CinematicScrollCanvas'));

export default function App() {
  const [lightbox, setLightbox] = useState({
    isOpen: false,
    imageSrc: '',
    title: '',
    subtitle: '',
  });

  const handleOpenLightbox = (imageSrc, title = '', subtitle = '') => {
    setLightbox({
      isOpen: true,
      imageSrc,
      title,
      subtitle,
    });
  };

  const handleCloseLightbox = () => {
    setLightbox(prev => ({ ...prev, isOpen: false }));
  };

  return (
    <div className="relative bg-[#09090b] text-[#f4f4f5] min-h-screen selection:bg-emerald-500/20 selection:text-emerald-400 overflow-x-hidden">
      {/* Cinematic 3D Ambient Background Canvas */}
      <Suspense fallback={null}>
        <CinematicScrollCanvas />
      </Suspense>

      {/* Persistent Navigation */}
      <Navbar />

      {/* Main Content Sections with 3D Cinematic Scroll Transitions */}
      <main className="relative z-10">
        <Hero />
        
        <ScrollSectionReveal>
          <SelectedWork onOpenLightbox={handleOpenLightbox} />
        </ScrollSectionReveal>

        <ScrollSectionReveal>
          <About onOpenLightbox={handleOpenLightbox} />
        </ScrollSectionReveal>

        <ScrollSectionReveal>
          <Skills />
        </ScrollSectionReveal>

        <ScrollSectionReveal>
          <Certificates onOpenLightbox={handleOpenLightbox} />
        </ScrollSectionReveal>
      </main>

      {/* Footer & Contact */}
      <ScrollSectionReveal>
        <Contact />
      </ScrollSectionReveal>

      {/* Universal Lightbox Modal for any Certificate, Dashboard or Mockup */}
      <LightboxModal
        isOpen={lightbox.isOpen}
        imageSrc={lightbox.imageSrc}
        title={lightbox.title}
        subtitle={lightbox.subtitle}
        onClose={handleCloseLightbox}
      />
    </div>
  );
}
