import React, { useState } from 'react';
import { SiteContent } from '../data/letterContent';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import { TulipEmblem } from './TulipIcons';

interface FinalSmileSectionProps {
  content: SiteContent['finalSmile'];
  smileCount: number;
  onSendSmile: () => void;
}

interface BurstParticle {
  id: number;
  tx: string;
  ty: string;
  rot: string;
  symbol: '♡' | '🌷';
}

const PARTICLE_OFFSETS: Array<Omit<BurstParticle, 'id'>> = [
  { tx: '-88px', ty: '-95px', rot: '-25deg', symbol: '♡' },
  { tx: '-42px', ty: '-125px', rot: '18deg', symbol: '♡' },
  { tx: '0px', ty: '-140px', rot: '-8deg', symbol: '♡' },
  { tx: '46px', ty: '-122px', rot: '24deg', symbol: '♡' },
  { tx: '90px', ty: '-92px', rot: '35deg', symbol: '♡' },
  { tx: '-64px', ty: '-68px', rot: '-40deg', symbol: '♡' },
  { tx: '66px', ty: '-72px', rot: '32deg', symbol: '♡' },
];

export const FinalSmileSection: React.FC<FinalSmileSectionProps> = ({
  content,
  smileCount,
  onSendSmile,
}) => {
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>();
  const [bursts, setBursts] = useState<BurstParticle[]>([]);

  const handleSmileClick = () => {
    onSendSmile();
    const baseId = Date.now();
    const nextBursts = PARTICLE_OFFSETS.map((item, idx) => ({
      ...item,
      id: baseId + idx,
    }));
    setBursts(nextBursts);
    setTimeout(() => {
      setBursts((current) => current.filter((b) => b.id < baseId));
    }, 1650);
  };

  const hasSent = smileCount > 0;

  return (
    <section
      id="start-with-a-smile"
      ref={ref}
      className={`reveal-section border-y border-[#efe0da] bg-[#fbf0f2] px-5 py-[76px] sm:px-8 sm:py-[88px] ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="mx-auto flex w-full max-w-[520px] flex-col items-center gap-4 text-center">
        <TulipEmblem
          width={40}
          height={48}
          className={hasSent ? 'scale-105 transition-transform duration-500' : ''}
        />

        <h2 className="font-display text-[24px] min-[360px]:text-[26px] sm:text-[32px] leading-[1.25] font-medium text-[#493c3c]">
          {hasSent ? content.sentHeading : content.heading}
        </h2>

        <p className="font-body max-w-[440px] text-[16px] min-[360px]:text-[17px] leading-[1.6] font-normal text-[#705f5c]">
          {hasSent ? content.sentBody : content.body}
        </p>

        <div className="relative pt-2">
          {/* Burst hearts */}
          <div className="pointer-events-none absolute left-1/2 top-2 z-20" aria-hidden="true">
            {bursts.map((particle) => (
              <span
                key={particle.id}
                className="animate-smile-burst font-accent absolute left-0 top-0 -translate-x-1/2 text-[20px] text-[#89475a]"
                style={
                  {
                    '--tx': particle.tx,
                    '--ty': particle.ty,
                    '--rot': particle.rot,
                  } as React.CSSProperties
                }
              >
                {particle.symbol}
              </span>
            ))}
          </div>

          <button
            type="button"
            onClick={handleSmileClick}
            className="font-body inline-flex min-h-[52px] cursor-pointer items-center justify-center rounded-full bg-[#89475a] px-8 py-3.5 text-[15px] font-medium text-white shadow-[0_8px_20px_-8px_rgba(137,71,90,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#73394a] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#89475a]"
          >
            {hasSent ? content.sentButtonLabel : content.buttonLabel}
          </button>
        </div>

        {hasSent && (
          <p
            role="status"
            className="font-body mt-1 rounded-full border border-[#ecdedb] bg-[#fffcfa] px-4 py-1.5 text-[13px] font-medium text-[#89475a] shadow-2xs"
          >
            {smileCount === 1
              ? '1 little smile received ♡'
              : `${smileCount} little smiles received ♡`}
          </p>
        )}
      </div>
    </section>
  );
};
