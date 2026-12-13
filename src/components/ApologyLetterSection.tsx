import React from 'react';
import { SiteContent } from '../data/letterContent';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import { EditableTextBlock } from './EditableTextBlock';
import { TulipEmblem } from './TulipIcons';

interface ApologyLetterSectionProps {
  content: SiteContent['apologyLetter'];
  isCustomized: boolean;
  onUpdateBody: (next: string) => void;
  onUpdateSignature: (next: string) => void;
  onResetLetter: () => void;
}

export const ApologyLetterSection: React.FC<ApologyLetterSectionProps> = ({
  content,
  isCustomized,
  onUpdateBody,
  onUpdateSignature,
  onResetLetter,
}) => {
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>();

  return (
    <section
      id="apology-letter"
      ref={ref}
      className={`reveal-section px-5 py-14 sm:px-8 sm:py-20 ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="mx-auto w-full max-w-[680px]">
        <article className="stationery-card relative flex w-full flex-col gap-7 p-6 sm:gap-8 sm:p-10">
          {/* Pastel blush washi tape accent */}
          <div
            className="pointer-events-none mx-auto -mt-9 mb-1 h-[24px] w-[96px] -rotate-1 rounded-[6px] border border-[#ecdedb] bg-[#f9e4e9]/95 shadow-xs sm:-mt-13"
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

            <div className="shrink-0 pt-0.5">
              <TulipEmblem width={40} height={48} />
            </div>
          </div>

          {/* Editable sincere apology body */}
          <div className="py-1">
            <EditableTextBlock
              value={content.body}
              onChange={onUpdateBody}
              ariaLabel="Sincere apology message"
              className="font-body text-[16px] min-[360px]:text-[17px] leading-[1.7] font-normal text-[#493c3c]"
            />
          </div>

          {/* Footer divider + personalization cue + signature */}
          <div className="flex flex-col gap-3 border-t border-[#efe0da] pt-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-body text-[12px] font-medium text-[#705f5c]">
                {content.helperHint}
              </span>
              {isCustomized && (
                <button
                  type="button"
                  onClick={onResetLetter}
                  className="font-body cursor-pointer text-[12px] font-medium text-[#89475a] underline underline-offset-2 hover:text-[#73394a]"
                >
                  Restore template text
                </button>
              )}
            </div>

            <div className="flex justify-end">
              <div className="w-full sm:w-auto sm:min-w-[240px]">
                <EditableTextBlock
                  value={content.signature}
                  onChange={onUpdateSignature}
                  multiline={false}
                  align="right"
                  ariaLabel="Letter signature"
                  className="font-accent text-[22px] min-[360px]:text-[24px] sm:text-[28px] leading-[1.25] font-normal text-[#89475a]"
                />
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
};
