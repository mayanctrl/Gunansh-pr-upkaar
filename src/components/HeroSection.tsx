import React, { useRef } from 'react';
import tulipIllustration from '../assets/tulip-illustration.png';
import { SiteContent } from '../data/letterContent';
import { gsap, useGSAP } from '../lib/gsapSetup';
import { ChevronDownIcon, MiniPetalAccent, TulipGardenSilhouette } from './TulipIcons';

interface HeroSectionProps {
  content: SiteContent['hero'];
  onTakeALook: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ content, onTakeALook }) => {
  const heroRef = useRef<HTMLElement | null>(null);
  const tulipWrapRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

        tl.from('.hero-tulip-main', {
          scale: 0.9,
          y: 18,
          autoAlpha: 0,
          duration: 0.75,
        })
          .from(
            '.hero-tulip-flank',
            {
              y: 22,
              autoAlpha: 0,
              stagger: 0.12,
              duration: 0.8,
            },
            '<0.15'
          )
          .from(
            '.hero-text-item',
            {
              y: 18,
              autoAlpha: 0,
              stagger: 0.1,
              duration: 0.65,
            },
            '<0.1'
          )
          .from(
            '.hero-scroll-cue',
            {
              y: -8,
              autoAlpha: 0,
              duration: 0.5,
            },
            '-=0.2'
          );

        if (tulipWrapRef.current && heroRef.current) {
          gsap.to(tulipWrapRef.current, {
            y: -24,
            ease: 'none',
            scrollTrigger: {
              trigger: heroRef.current,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.8,
            },
          });
        }
      });

      return () => mm.revert();
    },
    { scope: heroRef }
  );

  return (
    <header
      id="hero-top"
      ref={heroRef}
      className="relative flex min-h-[100svh] w-full flex-col items-center justify-between overflow-x-clip px-5 pb-6 pt-8 sm:px-8 sm:pb-10 sm:pt-12"
    >
      {/* Subtle floating botanical accents */}
      <div className="pointer-events-none absolute inset-0 mx-auto max-w-[1100px]" aria-hidden="true">
        <div className="animate-float-slow absolute left-8 top-12 opacity-80 sm:left-16 sm:top-16">
          <MiniPetalAccent size={21} />
        </div>
        <div
          className="animate-float-slow absolute right-14 top-20 opacity-75 sm:right-24 sm:top-24"
          style={{ animationDelay: '1.8s' }}
        >
          <MiniPetalAccent size={16} />
        </div>
      </div>

      {/* Top spacer matching Figma header spacing */}
      <div className="h-4 w-full shrink-0" aria-hidden="true" />

      {/* Centerpiece with layered tulip depth */}
      <div className="relative z-10 mx-auto flex w-full max-w-[720px] flex-col items-center gap-6 py-4 text-center md:gap-8">
        <div
          ref={tulipWrapRef}
          className="relative flex items-center justify-center"
          style={{ willChange: 'transform' }}
        >
          {/* Left & right soft botanical tulip depth silhouettes */}
          <div
            className="hero-tulip-flank pointer-events-none absolute -left-16 bottom-1 hidden opacity-70 sm:block md:-left-24"
            aria-hidden="true"
          >
            <TulipGardenSilhouette side="left" className="h-[138px] w-[104px]" />
          </div>
          <div
            className="hero-tulip-flank pointer-events-none absolute -right-16 bottom-1 hidden opacity-70 sm:block md:-right-24"
            aria-hidden="true"
          >
            <TulipGardenSilhouette side="right" className="h-[138px] w-[104px]" />
          </div>

          <div className="hero-tulip-main relative size-[184px] min-[360px]:size-[208px] md:size-[244px] overflow-hidden rounded-full border border-[#efe0da] bg-[#f7f2ee] shadow-[0_14px_36px_-16px_rgba(137,71,90,0.24)]">
            <img
              src={tulipIllustration}
              alt="Watercolor pink tulip illustration"
              className="h-full w-full object-cover object-center transition-transform duration-700 hover:scale-[1.03]"
            />
          </div>
        </div>

        <div className="flex w-full flex-col items-center gap-4">
          <p className="hero-text-item font-accent text-[24px] min-[360px]:text-[27px] sm:text-[30px] leading-[1.25] font-normal text-[#89475a]">
            {content.kicker}
          </p>

          <h1 className="hero-text-item font-display text-balance max-w-[560px] text-[30px] min-[360px]:text-[32px] sm:text-[42px] leading-[1.2] font-semibold text-[#493c3c]">
            {content.headline}
          </h1>

          <p className="hero-text-item font-body max-w-[360px] text-[16px] min-[360px]:text-[17px] leading-[1.55] font-normal text-[#705f5c]">
            {content.subtitle}
          </p>

          <div className="hero-text-item pt-2">
            <button
              type="button"
              onClick={onTakeALook}
              className="font-body inline-flex min-h-[52px] cursor-pointer items-center justify-center rounded-full bg-[#89475a] px-8 py-3.5 text-[15px] font-medium text-white shadow-[0_8px_20px_-8px_rgba(137,71,90,0.55)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#73394a] active:translate-y-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#89475a]"
            >
              {content.ctaLabel}
            </button>
          </div>
        </div>
      </div>

      {/* Scroll softly cue */}
      <a
        href="#apology-letter"
        onClick={(e) => {
          e.preventDefault();
          onTakeALook();
        }}
        className="hero-scroll-cue group relative z-10 inline-flex min-h-[44px] flex-col items-center justify-center gap-1 py-1 text-[#705f5c] transition-colors hover:text-[#89475a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#89475a]"
      >
        <span className="font-body text-[12px] font-medium tracking-[0.01em]">
          {content.scrollCue}
        </span>
        <ChevronDownIcon className="transition-transform duration-300 group-hover:translate-y-0.5" />
      </a>
    </header>
  );
};
