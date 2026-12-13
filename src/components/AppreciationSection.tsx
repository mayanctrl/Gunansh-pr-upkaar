import React from 'react';
import { SiteContent } from '../data/letterContent';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import { EditableTextBlock } from './EditableTextBlock';
import { AppreciationBadgeIcon } from './TulipIcons';

interface AppreciationSectionProps {
  content: SiteContent['appreciationSection'];
  onUpdateNote: (id: string, nextNote: string) => void;
}

export const AppreciationSection: React.FC<AppreciationSectionProps> = ({
  content,
  onUpdateNote,
}) => {
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>();

  return (
    <section
      id="just-so-you-know"
      ref={ref}
      className={`reveal-section px-5 py-14 sm:px-8 sm:py-20 ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="mx-auto flex w-full max-w-[860px] flex-col gap-8 sm:gap-10">
        {/* Centered section header */}
        <div className="flex flex-col items-center gap-1 text-center">
          <p className="font-accent text-[25px] min-[360px]:text-[28px] leading-[1.25] font-normal text-[#89475a]">
            {content.kicker}
          </p>
          <h2 className="font-display text-balance text-[24px] min-[360px]:text-[26px] sm:text-[32px] leading-[1.25] font-medium text-[#493c3c]">
            {content.heading}
          </h2>
        </div>

        {/* 4 appreciation cards (1-col mobile, 2x2 desktop) */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {content.items.map((item) => {
            const badgeBg = item.tone === 'blush' ? 'bg-[#f8dde3]' : 'bg-[#ebf0e6]';

            return (
              <article
                key={item.id}
                className="appreciation-card flex flex-col items-start gap-4 p-6 transition-transform duration-300 hover:-translate-y-0.5 sm:p-7"
              >
                <div
                  className={`flex size-[40px] shrink-0 items-center justify-center rounded-full ${badgeBg}`}
                >
                  <AppreciationBadgeIcon type={item.icon} />
                </div>

                <h3 className="font-display text-[21px] min-[360px]:text-[22px] leading-[1.3] font-medium text-[#493c3c]">
                  {item.title}
                </h3>

                <EditableTextBlock
                  value={item.note}
                  onChange={(next) => onUpdateNote(item.id, next)}
                  ariaLabel={`Note for ${item.title}`}
                  className="font-body text-[15px] leading-[1.6] font-normal text-[#705f5c]"
                />
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
