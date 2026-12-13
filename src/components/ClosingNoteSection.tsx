import React from 'react';
import tulipIllustration from '../assets/tulip-illustration.png';
import { SiteContent } from '../data/letterContent';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import { EditableTextBlock } from './EditableTextBlock';

interface ClosingNoteSectionProps {
  content: SiteContent['closingNote'];
  onUpdateBody: (next: string) => void;
}

export const ClosingNoteSection: React.FC<ClosingNoteSectionProps> = ({
  content,
  onUpdateBody,
}) => {
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>();

  return (
    <section
      id="one-last-note"
      ref={ref}
      className={`reveal-section px-5 py-14 sm:px-8 sm:py-20 ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="mx-auto w-full max-w-[860px]">
        <article className="stationery-card relative w-full p-6 sm:p-10">
          <div className="grid grid-cols-1 items-center gap-8 md:grid-cols-2 md:gap-10">
            {/* Pane 1: Watercolor tulip + handwritten p.s. */}
            <div className="flex flex-col items-center justify-center gap-4 text-center">
              <div className="w-[144px] sm:w-[176px] md:w-[196px] overflow-hidden rounded-[12px] border border-[#efe0da]/70 bg-[#f7f2ee]">
                <img
                  src={tulipIllustration}
                  alt="Soft pink watercolor tulip"
                  className="aspect-[144/193] h-auto w-full object-cover"
                />
              </div>
              <p className="font-accent text-[20px] min-[360px]:text-[22px] leading-[1.3] font-normal text-[#89475a]">
                {content.tulipCaption}
              </p>
            </div>

            {/* Pane 2: Page 02 heading & editable unhurried note */}
            <div className="flex flex-col items-start gap-4">
              <p className="font-accent text-[20px] min-[360px]:text-[22px] leading-[1.3] font-normal text-[#89475a]">
                {content.kicker}
              </p>
              <h2 className="font-display text-[24px] min-[360px]:text-[26px] sm:text-[30px] leading-[1.25] font-medium text-[#493c3c]">
                {content.heading}
              </h2>

              <div className="w-full py-1">
                <EditableTextBlock
                  value={content.body}
                  onChange={onUpdateBody}
                  ariaLabel="Closing note message"
                  className="font-body text-[16px] min-[360px]:text-[17px] leading-[1.7] font-normal text-[#493c3c]"
                />
              </div>

              <span className="font-body text-[12px] font-medium text-[#705f5c]">
                {content.helperHint}
              </span>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
};
