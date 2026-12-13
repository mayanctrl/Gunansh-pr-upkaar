import React, { useRef } from 'react';
import tulipIllustration from '../assets/tulip-illustration.png';
import { SiteContent } from '../data/letterContent';
import { gsap, useGSAP } from '../lib/gsapSetup';
import { TulipGardenSilhouette } from './TulipIcons';

interface ClosingNoteSectionProps {
  content: SiteContent['closingNote'];
}

export const ClosingNoteSection: React.FC<ClosingNoteSectionProps> = ({ content }) => {
  const sectionRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({
          defaults: { ease: 'power3.out' },
          scrollTrigger: {
            trigger: '.closing-card',
            start: 'top 80%',
            once: true,
          },
        });

        tl.from('.closing-card', {
          y: 30,
          autoAlpha: 0,
          duration: 0.7,
        })
          .from(
            '.closing-tulip-frame',
            {
              scale: 0.92,
              y: 16,
              autoAlpha: 0,
              duration: 0.7,
            },
            '<0.15'
          )
          .from(
            '.closing-bloom-stem',
            {
              scaleY: 0.65,
              transformOrigin: '50% 100%',
              autoAlpha: 0,
              stagger: 0.12,
              duration: 0.75,
            },
            '<0.1'
          )
          .from(
            '.closing-text-item',
            {
              y: 16,
              autoAlpha: 0,
              stagger: 0.12,
              duration: 0.6,
            },
            '<0.15'
          );
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="one-last-note"
      ref={sectionRef}
      className="px-5 py-14 sm:px-8 sm:py-24"
    >
      <div className="mx-auto w-full max-w-[860px]">
        <article className="closing-card stationery-card relative w-full overflow-hidden p-6 sm:p-10">
          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-10">
            {/* Pane 1: Blooming tulip garden vignette + handwritten p.s. */}
            <div className="relative flex flex-col items-center justify-center gap-4 text-center">
              <div className="relative flex items-end justify-center">
                <div
                  className="closing-bloom-stem pointer-events-none -mr-5 hidden sm:block"
                  aria-hidden="true"
                >
                  <TulipGardenSilhouette side="left" className="h-[118px] w-[84px] opacity-80" />
                </div>

                <div className="closing-tulip-frame relative z-10 w-[144px] sm:w-[176px] md:w-[196px] overflow-hidden rounded-[12px] border border-[#efe0da]/80 bg-[#f7f2ee] shadow-xs">
                  <img
                    src={tulipIllustration}
                    alt="Soft pink watercolor tulip"
                    loading="lazy"
                    decoding="async"
                    className="aspect-[144/193] h-auto w-full object-cover"
                  />
                </div>

                <div
                  className="closing-bloom-stem pointer-events-none -ml-5 hidden sm:block"
                  aria-hidden="true"
                >
                  <TulipGardenSilhouette side="right" className="h-[118px] w-[84px] opacity-80" />
                </div>
              </div>

              <p className="closing-text-item font-accent text-[20px] min-[360px]:text-[22px] leading-[1.3] font-normal text-[#89475a]">
                {content.tulipCaption}
              </p>
            </div>

            {/* Pane 2: Page 02 heading & unhurried note */}
            <div className="flex flex-col items-start gap-4">
              <p className="closing-text-item font-accent text-[20px] min-[360px]:text-[22px] leading-[1.3] font-normal text-[#89475a]">
                {content.kicker}
              </p>
              <h2 className="closing-text-item font-display text-balance text-[24px] min-[360px]:text-[26px] sm:text-[30px] leading-[1.25] font-medium text-[#493c3c]">
                {content.heading}
              </h2>

              <p className="closing-text-item font-body py-1 text-[16px] min-[360px]:text-[17px] leading-[1.7] font-normal text-[#493c3c]">
                {content.body}
              </p>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
};
