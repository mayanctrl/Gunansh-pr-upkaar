import React, { useEffect, useRef, useState } from 'react';
import qrCodeImg from '../assets/scan-me-qr.jpg';
import { gsap, useGSAP } from '../lib/gsapSetup';
import { TulipEmblem } from './TulipIcons';

export const ScanMeSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [zoomed, setZoomed] = useState(false);

  useEffect(() => {
    if (!zoomed) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomed(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [zoomed]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.scan-me-card', {
          y: 24,
          scale: 0.97,
          autoAlpha: 0,
          duration: 0.65,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.scan-me-card',
            start: 'top 90%',
            once: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="scan-me"
      ref={sectionRef}
      className="px-5 pb-8 pt-14 sm:px-8 sm:pb-12 sm:pt-20"
    >
      <div className="mx-auto flex w-full max-w-[560px] flex-col items-center">
        <article className="scan-me-card stationery-card relative flex w-full flex-col items-center p-6 pt-8 text-center sm:p-10">
          {/* Pastel blush washi tape */}
          <div
            className="pointer-events-none mx-auto -mt-11 mb-4 h-[20px] w-[84px] -rotate-2 rounded-[6px] border border-[#ecdedb] bg-[#f9e4e9]/95 shadow-2xs sm:-mt-13"
            aria-hidden="true"
          />

          <div className="mb-5 flex items-center justify-center gap-2.5">
            <TulipEmblem width={20} height={24} className="shrink-0" />
            <h2 className="font-display text-balance text-[22px] min-[360px]:text-[24px] sm:text-[26px] leading-[1.3] font-medium text-[#89475a]">
              This isn&apos;t just a song, Vedika... ❤️
            </h2>
            <TulipEmblem width={20} height={24} className="shrink-0" />
          </div>

          <button
            type="button"
            onClick={() => setZoomed(true)}
            aria-label="Enlarge QR code to scan"
            className="group relative cursor-pointer rounded-[14px] border border-[#efe0da] bg-white p-3.5 shadow-2xs transition-transform duration-200 hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#89475a]"
          >
            <img
              src={qrCodeImg}
              alt="QR code for Vedika's song"
              loading="lazy"
              decoding="async"
              className="aspect-square w-[176px] object-contain sm:w-[196px]"
            />
          </button>

          <div className="mt-6 flex flex-col gap-3.5 text-left sm:text-center">
            <p className="font-body text-[15.5px] min-[360px]:text-[16px] leading-[1.7] text-[#493c3c]">
              It&apos;s a little piece of my heart, filled with our memories, silly fights, endless
              conversations, Mumbai nights, and all those beautiful moments we&apos;ve shared.
            </p>
            <p className="font-body text-[15.5px] min-[360px]:text-[16px] leading-[1.7] text-[#493c3c]">
              I couldn&apos;t express everything through words, so I tried putting my feelings into
              a song.
            </p>
            <p className="font-body text-[15.5px] min-[360px]:text-[16px] leading-[1.7] text-[#493c3c]">
              Every line has a little bit of us.
            </p>
            <p className="font-body text-[15.5px] min-[360px]:text-[16px] leading-[1.7] font-medium text-[#493c3c]">
              Put on your earphones, scan this code, close your eyes, and listen.
            </p>
            <p className="font-body text-[15.5px] min-[360px]:text-[16px] leading-[1.7] text-[#493c3c]">
              Maybe you&apos;ll understand what my heart sometimes struggles to say. 🥹❤️
            </p>
            <p className="font-display pt-1 text-center text-[18px] sm:text-[20px] italic leading-[1.4] text-[#89475a]">
              This one is only for you, Kuchuu Puchhuu!
            </p>
          </div>
        </article>
      </div>

      {zoomed && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="QR code for Vedika's song"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#493c3c]/70 p-4 backdrop-blur-xs"
          onClick={() => setZoomed(false)}
        >
          <div
            className="polaroid-card flex w-full max-w-[360px] flex-col items-center gap-4 p-6 text-center"
            onClick={(e) => e.stopPropagation()}
          >
            <p className="font-display text-[20px] leading-[1.3] text-[#89475a]">
              This one is only for you, Kuchuu Puchhuu!
            </p>
            <div className="rounded-[14px] border border-[#efe0da] bg-white p-4">
              <img
                src={qrCodeImg}
                alt="QR code for Vedika's song"
                className="aspect-square w-[240px] max-w-full object-contain sm:w-[260px]"
              />
            </div>
            <button
              type="button"
              onClick={() => setZoomed(false)}
              className="font-body min-h-[42px] cursor-pointer rounded-full bg-[#89475a] px-6 text-[13px] font-medium text-white hover:bg-[#73394a]"
            >
              Close ✕
            </button>
          </div>
        </div>
      )}
    </section>
  );
};
