import React, { useEffect, useRef, useState } from 'react';
import { MemoryItem, SiteContent } from '../data/letterContent';
import { gsap, useGSAP } from '../lib/gsapSetup';
import { TulipEmblem } from './TulipIcons';

interface PolaroidGallerySectionProps {
  content: SiteContent['memoriesSection'];
  likedIds: Record<string, boolean>;
  onToggleLike: (id: string) => void;
}

interface MemoryCardProps {
  item: MemoryItem;
  index: number;
  isLiked: boolean;
  isDesktopTrack?: boolean;
  onToggleLike: (id: string) => void;
  onOpenLightbox: (id: string) => void;
}

const MemoryCard: React.FC<MemoryCardProps> = ({
  item,
  index,
  isLiked,
  isDesktopTrack = false,
  onToggleLike,
  onOpenLightbox,
}) => {
  const cardRef = useRef<HTMLElement | null>(null);

  // Subtle lightweight 3D tilt on desktop hover (respecting reduced motion)
  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!isDesktopTrack || e.pointerType !== 'mouse' || !cardRef.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = cardRef.current.getBoundingClientRect();
    const xRel = (e.clientX - rect.left) / rect.width - 0.5;
    const yRel = (e.clientY - rect.top) / rect.height - 0.5;
    gsap.to(cardRef.current, {
      rotateY: xRel * 6,
      rotateX: -yRel * 5,
      transformPerspective: 900,
      duration: 0.35,
      ease: 'power2.out',
      overwrite: 'auto',
    });
  };

  const handlePointerLeave = () => {
    if (!isDesktopTrack || !cardRef.current) return;
    gsap.to(cardRef.current, {
      rotateY: 0,
      rotateX: 0,
      duration: 0.45,
      ease: 'power2.out',
      overwrite: 'auto',
    });
  };

  const tapePositionClass =
    index === 0
      ? 'left-7 -rotate-3 border-[#dce1d7] bg-[#ebf0e6]'
      : index === 1
        ? 'right-6 rotate-2 border-[#ecdedb] bg-[#f9e4e9]'
        : index === 3
          ? 'left-8 -rotate-2 border-[#dce1d7] bg-[#ebf0e6]'
          : index === 4
            ? 'left-1/2 -translate-x-1/2 -rotate-1 border-[#ecdedb] bg-[#f9e4e9]'
            : 'right-7 rotate-3 border-[#dce1d7] bg-[#ebf0e6]';

  const scrapbookOffsetClass = isDesktopTrack
    ? index % 2 === 1
      ? 'lg:translate-y-3'
      : 'lg:-translate-y-1'
    : '';

  // Keep desktop horizontal cards slightly tighter so full photo + caption fit comfortably in 800px laptops
  const frameAspectClass = isDesktopTrack
    ? item.aspectClass === 'aspect-[4/3]'
      ? 'aspect-[4/3]'
      : 'aspect-[4/5]'
    : item.aspectClass;

  return (
    <article
      ref={cardRef}
      data-memory-style={item.motionStyle}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`memory-card polaroid-card relative flex flex-col p-4 pb-5 ${scrapbookOffsetClass} ${
        isDesktopTrack ? 'w-[330px] xl:w-[360px] shrink-0' : 'w-full sm:p-5 sm:pb-6'
      }`}
    >
      {/* Decorative pastel washi tape strip */}
      {item.tapeTone !== 'none' && (
        <div
          className={`pointer-events-none absolute -top-2.5 h-[18px] w-[58px] rounded-[6px] border shadow-2xs ${tapePositionClass}`}
          aria-hidden="true"
        />
      )}

      {/* Top memory metadata strip */}
      <div className="mb-3 flex items-center justify-between gap-2">
        <span className="font-body inline-flex items-center rounded-full border border-[#efe0da] bg-[#fff9f5] px-2.5 py-0.5 text-[11px] font-medium tracking-wider text-[#89475a]">
          MEMORY {item.numberLabel}
        </span>

        {item.hasHeart && (
          <button
            type="button"
            onClick={() => onToggleLike(item.id)}
            aria-pressed={isLiked}
            aria-label={isLiked ? `Unlike ${item.title}` : `Favorite ${item.title}`}
            className="font-accent inline-flex min-h-[36px] min-w-[36px] cursor-pointer items-center justify-center rounded-full text-[20px] leading-none text-[#89475a] transition-transform duration-200 hover:scale-110 hover:bg-[#fbf0f2] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#89475a]"
          >
            {isLiked ? '♥' : '♡'}
          </button>
        )}
      </div>

      {/* Photograph frame — click/tap to open full lightbox */}
      <button
        type="button"
        onClick={() => onOpenLightbox(item.id)}
        aria-label={`View ${item.title} in full screen`}
        className={`group relative w-full cursor-pointer overflow-hidden rounded-[6px] border border-[#dfc8c3] bg-[#fbf0f2] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#89475a] ${frameAspectClass}`}
      >
        <img
          src={item.imageSrc}
          alt={item.imageAlt}
          loading={index >= 2 ? 'lazy' : 'eager'}
          decoding="async"
          className={`memory-photo h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03] ${item.objectPositionClass}`}
        />

        <span className="font-body pointer-events-none absolute bottom-2.5 right-2.5 rounded-full border border-[#efe0da] bg-[#fffcfa]/90 px-2.5 py-1 text-[11px] font-medium text-[#493c3c] opacity-90 shadow-2xs backdrop-blur-xs transition-opacity sm:opacity-0 sm:group-hover:opacity-100">
          Tap to view
        </span>
      </button>

      {/* Memory Title + Exact Caption */}
      <div className="flex flex-col gap-2 pt-4">
        <h3 className="font-display text-[19px] min-[360px]:text-[20px] leading-[1.3] font-medium text-[#493c3c]">
          {item.title}
        </h3>
        <p className="font-body text-[14.5px] min-[360px]:text-[15px] leading-[1.65] font-normal text-[#705f5c]">
          {item.caption}
        </p>
      </div>
    </article>
  );
};

export const PolaroidGallerySection: React.FC<PolaroidGallerySectionProps> = ({
  content,
  likedIds,
  onToggleLike,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const desktopStageRef = useRef<HTMLDivElement | null>(null);
  const desktopTrackRef = useRef<HTMLDivElement | null>(null);
  const mobileStemRef = useRef<SVGLineElement | null>(null);

  const [lightboxId, setLightboxId] = useState<string | null>(null);
  const [activeDesktopIndex, setActiveDesktopIndex] = useState(0);

  const activeLightboxIndex = content.items.findIndex((item) => item.id === lightboxId);
  const activeLightboxItem: MemoryItem | undefined =
    activeLightboxIndex >= 0 ? content.items[activeLightboxIndex] : undefined;

  useEffect(() => {
    if (!lightboxId) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxId(null);
      } else if (e.key === 'ArrowRight') {
        const nextIdx = (activeLightboxIndex + 1) % content.items.length;
        setLightboxId(content.items[nextIdx].id);
      } else if (e.key === 'ArrowLeft') {
        const prevIdx =
          (activeLightboxIndex - 1 + content.items.length) % content.items.length;
        setLightboxId(content.items[prevIdx].id);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxId, activeLightboxIndex, content.items]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      // Header entrance on all non-reduced-motion screens
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.memories-header-item', {
          y: 22,
          autoAlpha: 0,
          stagger: 0.1,
          duration: 0.65,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.memories-header',
            start: 'top 84%',
            once: true,
          },
        });
      });

      // Desktop (>= 1024px): Horizontal Scrapbook Journey via ScrollTrigger + containerAnimation
      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        const stage = desktopStageRef.current;
        const track = desktopTrackRef.current;
        if (!stage || !track) return;

        const getScrollDistance = () =>
          Math.max(0, track.scrollWidth - stage.clientWidth + 64);

        const horizontalTween = gsap.to(track, {
          x: () => -getScrollDistance(),
          ease: 'none',
          scrollTrigger: {
            trigger: stage,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            start: 'top 28px',
            end: () => `+=${Math.max(900, getScrollDistance() * 1.15)}`,
            onUpdate: (self) => {
              const idx = Math.min(
                content.items.length - 1,
                Math.floor(self.progress * content.items.length)
              );
              setActiveDesktopIndex(idx);
            },
          },
        });

        const cards = gsap.utils.toArray<HTMLElement>('.desktop-memories-track .memory-card');
        cards.forEach((card, i) => {
          const style = card.dataset.memoryStyle;
          if (i === 0) {
            gsap.from(card, {
              y: 26,
              rotation: -2.5,
              autoAlpha: 0,
              duration: 0.7,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: stage,
                start: 'top 78%',
                once: true,
              },
            });
            return;
          }

          const fromVars: gsap.TweenVars =
            style === 'develop'
              ? { scale: 0.94, opacity: 0.55 }
              : style === 'paper-rise'
                ? { y: 24, opacity: 0.55 }
                : style === 'tilt-opposite'
                  ? { rotation: 2.5, y: 16, opacity: 0.55 }
                  : style === 'garba-sway'
                    ? { rotation: -2.5, y: 20, scale: 0.96, opacity: 0.55 }
                    : { scale: 0.93, y: 18, opacity: 0.55 };

          gsap.fromTo(card, fromVars, {
            y: 0,
            scale: 1,
            rotation: 0,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              containerAnimation: horizontalTween,
              trigger: card,
              start: 'left 98%',
              end: 'left 68%',
              scrub: 0.5,
            },
          });
        });
      });

      // Mobile & Tablet (< 1024px): Vertical Botanical Scrapbook Storytelling (NO pinning)
      mm.add('(max-width: 1023px) and (prefers-reduced-motion: no-preference)', () => {
        if (mobileStemRef.current) {
          const lineLength = 1000;
          gsap.set(mobileStemRef.current, {
            strokeDasharray: lineLength,
            strokeDashoffset: lineLength,
          });
          gsap.to(mobileStemRef.current, {
            strokeDashoffset: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: '.mobile-memories-list',
              start: 'top 75%',
              end: 'bottom 80%',
              scrub: 0.6,
            },
          });
        }

        const mobileCards = gsap.utils.toArray<HTMLElement>('.mobile-memories-list .memory-card');
        mobileCards.forEach((card) => {
          const style = card.dataset.memoryStyle;

          const fromVars: gsap.TweenVars =
            style === 'tilt-playful'
              ? { y: 28, rotation: -3, autoAlpha: 0 }
              : style === 'develop'
                ? { scale: 0.94, autoAlpha: 0 }
                : style === 'paper-rise'
                  ? { y: 36, autoAlpha: 0 }
                  : style === 'tilt-opposite'
                    ? { x: 14, rotation: 2.5, autoAlpha: 0 }
                    : style === 'garba-sway'
                      ? { y: 32, rotation: -2, scale: 0.96, autoAlpha: 0 }
                      : { scale: 0.93, y: 26, autoAlpha: 0 };

          gsap.from(card, {
            ...fromVars,
            duration: 0.7,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 84%',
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
      id="our-little-memories"
      ref={sectionRef}
      className="relative overflow-x-clip py-14 sm:py-20"
    >
      {/* Section Header */}
      <div className="memories-header mx-auto flex max-w-[540px] flex-col items-center gap-2 px-5 text-center sm:px-8">
        <p className="memories-header-item font-accent text-[25px] min-[360px]:text-[28px] leading-[1.25] font-normal text-[#89475a]">
          {content.kicker}
        </p>
        <h2 className="memories-header-item font-display text-balance text-[26px] min-[360px]:text-[28px] sm:text-[34px] leading-[1.25] font-medium text-[#493c3c]">
          {content.heading}
        </h2>
        <p className="memories-header-item font-body pt-1 text-[15px] leading-[1.6] font-normal text-[#705f5c]">
          {content.subtitle}
        </p>
      </div>

      {/* DESKTOP (>= 1024px): Horizontal Scrapbook Journey */}
      <div
        ref={desktopStageRef}
        className="mt-10 hidden overflow-hidden py-4 lg:block"
      >
        <div className="mx-auto mb-5 flex max-w-[1180px] items-center justify-between px-10">
          <div className="flex items-center gap-2.5">
            <TulipEmblem width={22} height={26} />
            <span className="font-body text-[13px] font-medium text-[#705f5c]">
              Scroll down to turn through our six memories
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="font-body text-[12px] font-medium tabular-nums text-[#89475a]">
              0{activeDesktopIndex + 1} / 0{content.items.length}
            </span>
            <div className="flex items-center gap-1.5" aria-hidden="true">
              {content.items.map((item, idx) => (
                <span
                  key={item.id}
                  className={`block h-1.5 rounded-full transition-all duration-300 ${
                    idx === activeDesktopIndex
                      ? 'w-6 bg-[#89475a]'
                      : 'w-1.5 bg-[#dfc8c3]'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        <div
          ref={desktopTrackRef}
          className="desktop-memories-track relative flex items-start gap-8 pl-[max(2.5rem,calc((100vw-1180px)/2+2.5rem))] pr-16 pt-4 pb-8"
          style={{ willChange: 'transform' }}
        >
          {content.items.map((item, index) => (
            <MemoryCard
              key={item.id}
              item={item}
              index={index}
              isDesktopTrack
              isLiked={Boolean(likedIds[item.id])}
              onToggleLike={onToggleLike}
              onOpenLightbox={setLightboxId}
            />
          ))}
        </div>
      </div>

      {/* MOBILE & TABLET (< 1024px): Vertical Botanical Scrapbook Journey */}
      <div className="mobile-memories-list relative mx-auto mt-10 max-w-[540px] px-5 sm:px-8 lg:hidden">
        {/* Delicate botanical vertical stem connecting all 6 memories */}
        <svg
          className="pointer-events-none absolute left-1/2 top-4 h-[calc(100%-2rem)] w-6 -translate-x-1/2"
          viewBox="0 0 24 1000"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <line
            x1="12"
            y1="0"
            x2="12"
            y2="1000"
            stroke="#EFE0DA"
            strokeWidth="1.5"
            strokeDasharray="4 6"
          />
          <line
            ref={mobileStemRef}
            x1="12"
            y1="0"
            x2="12"
            y2="1000"
            stroke="#DFC8C3"
            strokeWidth="1.8"
          />
        </svg>

        <div className="relative z-10 flex flex-col gap-10">
          {content.items.map((item, index) => (
            <MemoryCard
              key={item.id}
              item={item}
              index={index}
              isLiked={Boolean(likedIds[item.id])}
              onToggleLike={onToggleLike}
              onOpenLightbox={setLightboxId}
            />
          ))}
        </div>
      </div>

      {/* Memory Photo Lightbox Modal */}
      {activeLightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeLightboxItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#493c3c]/70 p-3 backdrop-blur-xs sm:p-6"
          onClick={() => setLightboxId(null)}
        >
          <div
            className="polaroid-card relative flex max-h-[92svh] w-full max-w-[560px] flex-col overflow-hidden p-4 pb-5 sm:p-5 sm:pb-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="mb-3 flex items-center justify-between gap-2">
              <span className="font-body text-[12px] font-medium text-[#89475a]">
                Memory {activeLightboxItem.numberLabel} of 0{content.items.length}
              </span>
              <button
                type="button"
                onClick={() => setLightboxId(null)}
                aria-label="Close photograph viewer"
                className="font-body inline-flex min-h-[38px] cursor-pointer items-center justify-center rounded-full border border-[#efe0da] bg-[#fff9f5] px-4 text-[13px] font-medium text-[#493c3c] hover:border-[#89475a]/50 hover:text-[#89475a]"
              >
                Close ✕
              </button>
            </div>

            <div className="relative flex max-h-[45svh] w-full shrink-0 items-center justify-center overflow-hidden rounded-[6px] border border-[#dfc8c3] bg-[#fbf0f2] sm:max-h-[54svh]">
              <img
                src={activeLightboxItem.imageSrc}
                alt={activeLightboxItem.imageAlt}
                className="max-h-[45svh] w-auto max-w-full object-contain sm:max-h-[54svh]"
              />
            </div>

            <div className="overflow-y-auto pt-4">
              <h3 className="font-display text-[20px] leading-[1.3] font-medium text-[#493c3c]">
                {activeLightboxItem.title}
              </h3>
              <p className="font-body mt-1.5 text-[14.5px] leading-[1.6] text-[#705f5c]">
                {activeLightboxItem.caption}
              </p>
            </div>

            <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#efe0da] pt-3">
              <button
                type="button"
                onClick={() => {
                  const prevIdx =
                    (activeLightboxIndex - 1 + content.items.length) % content.items.length;
                  setLightboxId(content.items[prevIdx].id);
                }}
                className="font-body min-h-[42px] cursor-pointer rounded-full border border-[#efe0da] bg-[#fff9f5] px-5 text-[13px] font-medium text-[#493c3c] transition-colors hover:border-[#89475a]/45"
              >
                ← Previous
              </button>
              <button
                type="button"
                onClick={() => {
                  const nextIdx = (activeLightboxIndex + 1) % content.items.length;
                  setLightboxId(content.items[nextIdx].id);
                }}
                className="font-body min-h-[42px] cursor-pointer rounded-full bg-[#89475a] px-5 text-[13px] font-medium text-white transition-colors hover:bg-[#73394a]"
              >
                Next →
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
