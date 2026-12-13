import React, { useRef, useState } from 'react';
import { gsap, ScrollTrigger, useGSAP } from '../lib/gsapSetup';

interface ChapterItem {
  id: string;
  label: string;
}

const CHAPTERS: ChapterItem[] = [
  { id: 'hero-top', label: 'Intro' },
  { id: 'apology-letter', label: 'Letter' },
  { id: 'our-little-memories', label: 'Memories' },
  { id: 'just-so-you-know', label: 'Adore' },
  { id: 'one-last-note', label: 'Note' },
  { id: 'start-with-a-smile', label: 'Smile' },
];

export const StoryProgressBar: React.FC = () => {
  const barRef = useRef<HTMLDivElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [activeId, setActiveId] = useState<string>('hero-top');

  useGSAP(
    () => {
      if (barRef.current) {
        gsap.set(barRef.current, { scaleX: 0 });
        gsap.to(barRef.current, {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: document.documentElement,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.25,
          },
        });
      }

      CHAPTERS.forEach((chapter) => {
        const target = document.getElementById(chapter.id);
        if (!target) return;
        ScrollTrigger.create({
          trigger: target,
          start: 'top 52%',
          end: 'bottom 48%',
          onEnter: () => setActiveId(chapter.id),
          onEnterBack: () => setActiveId(chapter.id),
        });
      });
    },
    { scope: containerRef }
  );

  const jumpTo = (id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
  };

  return (
    <div ref={containerRef}>
      {/* Top scrubbed progress hairline */}
      <div
        className="pointer-events-none fixed left-0 right-0 top-0 z-50 h-[2.5px] bg-[#efe0da]/55"
        aria-hidden="true"
      >
        <div
          ref={barRef}
          className="h-full w-full origin-left bg-[#89475a]/85"
          style={{ willChange: 'transform' }}
        />
      </div>

      {/* Desktop story chapter route dots (inspired by scroll-world) */}
      <nav
        aria-label="Story chapters"
        className="fixed right-6 top-1/2 z-40 hidden -translate-y-1/2 flex-col items-end gap-3 xl:flex"
      >
        {CHAPTERS.map((chapter) => {
          const isActive = activeId === chapter.id;
          return (
            <button
              key={chapter.id}
              type="button"
              onClick={() => jumpTo(chapter.id)}
              aria-label={`Jump to ${chapter.label}`}
              aria-current={isActive ? 'true' : undefined}
              className="group flex cursor-pointer items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#89475a]"
            >
              <span
                className={`font-body rounded-full bg-[#fffcfa]/95 px-2.5 py-0.5 text-[11px] font-medium shadow-2xs transition-all duration-200 opacity-0 group-hover:opacity-100 ${
                  isActive ? 'text-[#89475a]' : 'text-[#705f5c]'
                }`}
              >
                {chapter.label}
              </span>
              <span
                className={`block rounded-full border transition-all duration-300 ${
                  isActive
                    ? 'size-2.5 border-[#89475a] bg-[#89475a] scale-110'
                    : 'size-2 border-[#dfc8c3] bg-[#fffcfa] group-hover:border-[#89475a]'
                }`}
              />
            </button>
          );
        })}
      </nav>
    </div>
  );
};
