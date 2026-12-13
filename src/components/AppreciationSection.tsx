import React, { useRef } from 'react';
import { SiteContent } from '../data/letterContent';
import { gsap, useGSAP } from '../lib/gsapSetup';
import { AppreciationBadgeIcon } from './TulipIcons';

interface AppreciationSectionProps {
  content: SiteContent['appreciationSection'];
}

export const AppreciationSection: React.FC<AppreciationSectionProps> = ({ content }) => {
  const sectionRef = useRef<HTMLElement | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.adore-header-item', {
          y: 20,
          autoAlpha: 0,
          stagger: 0.1,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.adore-header',
            start: 'top 85%',
            once: true,
          },
        });

        gsap.utils.toArray<HTMLElement>('.adore-card').forEach((card, index) => {
          gsap.from(card, {
            y: 26,
            scale: 0.97,
            autoAlpha: 0,
            duration: 0.65,
            delay: (index % 2) * 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 90%',
              once: true,
            },
          });
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="just-so-you-know"
      ref={sectionRef}
      className="px-5 py-14 sm:px-8 sm:py-24"
    >
      <div className="mx-auto flex w-full max-w-[860px] flex-col gap-8 sm:gap-12">
        {/* Centered section header */}
        <div className="adore-header flex flex-col items-center gap-1.5 text-center">
          <p className="adore-header-item font-accent text-[25px] min-[360px]:text-[28px] leading-[1.25] font-normal text-[#89475a]">
            {content.kicker}
          </p>
          <h2 className="adore-header-item font-display text-balance text-[24px] min-[360px]:text-[26px] sm:text-[32px] leading-[1.25] font-medium text-[#493c3c]">
            {content.heading}
          </h2>
        </div>

        {/* 4 appreciation cards (1-col mobile, 2x2 desktop) */}
        <div className="adore-grid grid grid-cols-1 gap-6 md:grid-cols-2">
          {content.items.map((item) => {
            const badgeBg = item.tone === 'blush' ? 'bg-[#f8dde3]' : 'bg-[#ebf0e6]';

            return (
              <article
                key={item.id}
                className="adore-card appreciation-card group flex flex-col items-start gap-4 p-6 transition-[border-color,box-shadow] duration-300 hover:border-[#dfc8c3] hover:shadow-md sm:p-7"
              >
                <div
                  className={`flex size-[40px] shrink-0 items-center justify-center rounded-full transition-transform duration-300 group-hover:scale-110 ${badgeBg}`}
                >
                  <AppreciationBadgeIcon type={item.icon} />
                </div>

                <h3 className="font-display text-[21px] min-[360px]:text-[22px] leading-[1.3] font-medium text-[#493c3c]">
                  {item.title}
                </h3>

                <p className="font-body text-[15px] leading-[1.65] font-normal text-[#705f5c]">
                  {item.note}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
