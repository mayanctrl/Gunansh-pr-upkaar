import React, { useEffect, useState } from 'react';
import { ApologyLetterSection } from './components/ApologyLetterSection';
import { AppreciationSection } from './components/AppreciationSection';
import { ClosingNoteSection } from './components/ClosingNoteSection';
import { FinalSmileSection } from './components/FinalSmileSection';
import { FloatingAmbientButton, FloatingPetalsOverlay } from './components/FloatingPetals';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { PolaroidGallerySection } from './components/PolaroidGallerySection';
import { ScanMeSection } from './components/ScanMeSection';
import { StoryProgressBar } from './components/StoryProgressBar';
import { SITE_CONTENT } from './data/letterContent';
import { ScrollTrigger } from './lib/gsapSetup';

export const App: React.FC = () => {
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>({});
  const [smileCount, setSmileCount] = useState(0);
  const [petalsActive, setPetalsActive] = useState(false);

  // Refresh ScrollTrigger measurements once fonts and images finish loading
  useEffect(() => {
    let cancelled = false;
    const refresh = () => {
      if (!cancelled) ScrollTrigger.refresh();
    };

    if (document.fonts?.ready) {
      document.fonts.ready.then(refresh);
    }
    window.addEventListener('load', refresh);
    return () => {
      cancelled = true;
      window.removeEventListener('load', refresh);
    };
  }, []);

  const scrollToApology = () => {
    const target = document.getElementById('apology-letter');
    if (!target) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
  };

  const togglePolaroidLike = (id: string) => {
    setLikedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleSendSmile = () => {
    setSmileCount((prev) => prev + 1);
    setPetalsActive(true);
  };

  return (
    <div className="min-h-screen w-full bg-[#fff9f5] text-[#493c3c]">
      <StoryProgressBar />
      <FloatingAmbientButton
        active={petalsActive}
        onToggle={() => setPetalsActive((prev) => !prev)}
      />
      <FloatingPetalsOverlay active={petalsActive} />

      <HeroSection content={SITE_CONTENT.hero} onTakeALook={scrollToApology} />

      <main>
        <ApologyLetterSection content={SITE_CONTENT.apologyLetter} />

        <PolaroidGallerySection
          content={SITE_CONTENT.memoriesSection}
          likedIds={likedIds}
          onToggleLike={togglePolaroidLike}
        />

        <AppreciationSection content={SITE_CONTENT.appreciationSection} />

        <ClosingNoteSection content={SITE_CONTENT.closingNote} />

        <FinalSmileSection
          content={SITE_CONTENT.finalSmile}
          smileCount={smileCount}
          onSendSmile={handleSendSmile}
        />

        <ScanMeSection />
      </main>

      <Footer text={SITE_CONTENT.footer.text} />
    </div>
  );
};

export default App;
