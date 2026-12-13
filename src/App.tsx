import React, { useEffect, useMemo, useState } from 'react';
import { ApologyLetterSection } from './components/ApologyLetterSection';
import { AppreciationSection } from './components/AppreciationSection';
import { ClosingNoteSection } from './components/ClosingNoteSection';
import { FinalSmileSection } from './components/FinalSmileSection';
import { FloatingAmbientButton, FloatingPetalsOverlay } from './components/FloatingPetals';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { PolaroidGallerySection } from './components/PolaroidGallerySection';
import { DEFAULT_SITE_CONTENT, SiteContent } from './data/letterContent';

const STORAGE_KEY = 'tulip_letter_state_v1';

interface PersistedState {
  content: SiteContent;
  likedIds: Record<string, boolean>;
  smileCount: number;
}

function loadInitialState(): PersistedState {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { content: DEFAULT_SITE_CONTENT, likedIds: {}, smileCount: 0 };
    }
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      content: parsed.content ?? DEFAULT_SITE_CONTENT,
      likedIds: parsed.likedIds ?? {},
      smileCount: typeof parsed.smileCount === 'number' ? parsed.smileCount : 0,
    };
  } catch {
    return { content: DEFAULT_SITE_CONTENT, likedIds: {}, smileCount: 0 };
  }
}

export const App: React.FC = () => {
  const [state, setState] = useState<PersistedState>(() => loadInitialState());
  const [petalsActive, setPetalsActive] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors if user uploads very large local photos
    }
  }, [state]);

  const scrollToApology = () => {
    const target = document.getElementById('apology-letter');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const isLetterCustomized = useMemo(() => {
    return (
      state.content.apologyLetter.body !== DEFAULT_SITE_CONTENT.apologyLetter.body ||
      state.content.apologyLetter.signature !== DEFAULT_SITE_CONTENT.apologyLetter.signature
    );
  }, [state.content.apologyLetter]);

  const hasAnyCustomization = useMemo(() => {
    return (
      JSON.stringify(state.content) !== JSON.stringify(DEFAULT_SITE_CONTENT) ||
      Object.values(state.likedIds).some(Boolean) ||
      state.smileCount > 0
    );
  }, [state]);

  const updateApologyBody = (body: string) => {
    setState((prev) => ({
      ...prev,
      content: {
        ...prev.content,
        apologyLetter: { ...prev.content.apologyLetter, body },
      },
    }));
  };

  const updateApologySignature = (signature: string) => {
    setState((prev) => ({
      ...prev,
      content: {
        ...prev.content,
        apologyLetter: { ...prev.content.apologyLetter, signature },
      },
    }));
  };

  const resetApologyLetter = () => {
    setState((prev) => ({
      ...prev,
      content: {
        ...prev.content,
        apologyLetter: DEFAULT_SITE_CONTENT.apologyLetter,
      },
    }));
  };

  const togglePolaroidLike = (id: string) => {
    setState((prev) => ({
      ...prev,
      likedIds: { ...prev.likedIds, [id]: !prev.likedIds[id] },
    }));
  };

  const updatePolaroidPhoto = (id: string, imageSrc: string | undefined) => {
    setState((prev) => ({
      ...prev,
      content: {
        ...prev.content,
        polaroidsSection: {
          ...prev.content.polaroidsSection,
          items: prev.content.polaroidsSection.items.map((item) =>
            item.id === id ? { ...item, imageSrc } : item
          ),
        },
      },
    }));
  };

  const updatePolaroidCaption = (id: string, caption: string) => {
    setState((prev) => ({
      ...prev,
      content: {
        ...prev.content,
        polaroidsSection: {
          ...prev.content.polaroidsSection,
          items: prev.content.polaroidsSection.items.map((item) =>
            item.id === id ? { ...item, caption } : item
          ),
        },
      },
    }));
  };

  const updateAppreciationNote = (id: string, note: string) => {
    setState((prev) => ({
      ...prev,
      content: {
        ...prev.content,
        appreciationSection: {
          ...prev.content.appreciationSection,
          items: prev.content.appreciationSection.items.map((item) =>
            item.id === id ? { ...item, note } : item
          ),
        },
      },
    }));
  };

  const updateClosingNoteBody = (body: string) => {
    setState((prev) => ({
      ...prev,
      content: {
        ...prev.content,
        closingNote: { ...prev.content.closingNote, body },
      },
    }));
  };

  const handleSendSmile = () => {
    setState((prev) => ({ ...prev, smileCount: prev.smileCount + 1 }));
    setPetalsActive(true);
  };

  const handleResetAll = () => {
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
    setPetalsActive(false);
    setState({ content: DEFAULT_SITE_CONTENT, likedIds: {}, smileCount: 0 });
  };

  return (
    <div className="min-h-screen w-full bg-[#fff9f5] text-[#493c3c]">
      <FloatingAmbientButton
        active={petalsActive}
        onToggle={() => setPetalsActive((prev) => !prev)}
      />
      <FloatingPetalsOverlay active={petalsActive} />

      <HeroSection content={state.content.hero} onTakeALook={scrollToApology} />

      <main>
        <ApologyLetterSection
          content={state.content.apologyLetter}
          isCustomized={isLetterCustomized}
          onUpdateBody={updateApologyBody}
          onUpdateSignature={updateApologySignature}
          onResetLetter={resetApologyLetter}
        />

        <PolaroidGallerySection
          content={state.content.polaroidsSection}
          likedIds={state.likedIds}
          onToggleLike={togglePolaroidLike}
          onUpdatePhoto={updatePolaroidPhoto}
          onUpdateCaption={updatePolaroidCaption}
        />

        <AppreciationSection
          content={state.content.appreciationSection}
          onUpdateNote={updateAppreciationNote}
        />

        <ClosingNoteSection
          content={state.content.closingNote}
          onUpdateBody={updateClosingNoteBody}
        />

        <FinalSmileSection
          content={state.content.finalSmile}
          smileCount={state.smileCount}
          onSendSmile={handleSendSmile}
        />
      </main>

      <Footer
        text={state.content.footer.text}
        hasCustomizations={hasAnyCustomization}
        onResetAll={handleResetAll}
      />
    </div>
  );
};

export default App;
