import React, { useRef } from 'react';
import { SiteContent } from '../data/letterContent';
import { gsap, useGSAP } from '../lib/gsapSetup';
import { TulipEmblem } from './TulipIcons';

interface ApologyLetterSectionProps {
  content: SiteContent['apologyLetter'];
}

export const ApologyLetterSection: React.FC<ApologyLetterSectionProps> = ({ content }) => {
  const sectionRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({
          defaults: { ease: 'power3.out' },
          scrollTrigger: {
            trigger: '.letter-card',
            start: 'top 80%',
            once: true,
          },
        });

        tl.from('.letter-card', {
          y: 34,
          rotationX: 5,
          transformPerspective: 900,
          autoAlpha: 0,
          duration: 0.75,
        })
          .from(
            '.letter-tape',
            {
              y: -12,
              scaleX: 0.85,
              autoAlpha: 0,
              duration: 0.45,
            },
            '<0.2'
          )
          .from(
            '.letter-emblem',
            {
              scale: 0.75,
              rotation: -8,
              autoAlpha: 0,
              duration: 0.5,
            },
            '<0.1'
          )
          .from(
            '.letter-paragraph',
            {
              y: 14,
              autoAlpha: 0,
              stagger: 0.13,
              duration: 0.55,
            },
            '-=0.25'
          )
          .from(
            '.letter-signature',
            {
              y: 10,
              autoAlpha: 0,
              duration: 0.5,
            },
            '-=0.2'
          );
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="apology-letter"
      ref={sectionRef}
      className="px-5 py-14 sm:px-8 sm:py-24"
    >
      <div className="mx-auto w-full max-w-[680px]">
        <article className="letter-card stationery-card relative flex w-full flex-col gap-6 p-6 sm:gap-8 sm:p-10">
          {/* Pastel blush washi tape seal */}
          <div
            className="letter-tape pointer-events-none mx-auto -mt-9 mb-1 h-[24px] w-[96px] -rotate-1 rounded-[6px] border border-[#ecdedb] bg-[#f9e4e9]/95 shadow-xs sm:-mt-13"
            aria-hidden="true"
          />

          {/* Letter header */}
          <div className="flex items-start justify-between gap-4">
            <div className="flex min-w-0 flex-1 flex-col gap-1">
              <p className="font-accent text-[20px] min-[360px]:text-[22px] leading-[1.3] font-normal text-[#89475a]">
                {content.kicker}
              </p>
              <h2 className="font-display text-[24px] min-[360px]:text-[26px] sm:text-[30px] leading-[1.25] font-medium text-[#493c3c]">
                {content.heading}
              </h2>
            </div>

            <div className="letter-emblem shrink-0 pt-0.5">
              <TulipEmblem width={40} height={48} />
            </div>
          </div>

          {/* Sincere apology paragraphs with exact copy and natural reading rhythm */}
          <div className="flex flex-col gap-4 py-1">
            {content.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className={`letter-paragraph font-body text-[16px] min-[360px]:text-[17px] leading-[1.7] ${
                  index === 0 ? 'font-medium text-[#89475a]' : 'font-normal text-[#493c3c]'
                }`}
              >
                {paragraph}
              </p>
            ))}
          </div>

          {/* Signature footer */}
          <div className="letter-signature flex items-center justify-between gap-3 border-t border-[#efe0da] pt-6">
            <span className="font-body text-[12px] font-medium text-[#705f5c]">
              With all my heart
            </span>

            <p className="font-accent text-[22px] min-[360px]:text-[25px] sm:text-[28px] leading-[1.25] font-normal text-[#89475a]">
              {content.signature}
            </p>
          </div>
        </article>
      </div>
    </section>
  );
};
