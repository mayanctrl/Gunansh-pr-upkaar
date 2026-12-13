import React, { useEffect, useRef, useState } from 'react';
import { PolaroidItem, SiteContent } from '../data/letterContent';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import { EditableTextBlock } from './EditableTextBlock';
import { CameraIcon } from './TulipIcons';

interface PolaroidGallerySectionProps {
  content: SiteContent['polaroidsSection'];
  likedIds: Record<string, boolean>;
  onToggleLike: (id: string) => void;
  onUpdatePhoto: (id: string, imageSrc: string | undefined) => void;
  onUpdateCaption: (id: string, caption: string) => void;
}

export const PolaroidGallerySection: React.FC<PolaroidGallerySectionProps> = ({
  content,
  likedIds,
  onToggleLike,
  onUpdatePhoto,
  onUpdateCaption,
}) => {
  const { ref, isVisible } = useRevealOnScroll<HTMLElement>();
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [targetIdForUpload, setTargetIdForUpload] = useState<string | null>(null);
  const [lightboxId, setLightboxId] = useState<string | null>(null);
  const [uploadNotice, setUploadNotice] = useState<string | null>(null);

  const filledPhotos = content.items.filter((item) => Boolean(item.imageSrc));
  const activeLightboxIndex = filledPhotos.findIndex((item) => item.id === lightboxId);
  const activeLightboxItem: PolaroidItem | undefined =
    activeLightboxIndex >= 0 ? filledPhotos[activeLightboxIndex] : undefined;

  useEffect(() => {
    if (!lightboxId) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLightboxId(null);
      } else if (e.key === 'ArrowRight' && filledPhotos.length > 1) {
        const nextIdx = (activeLightboxIndex + 1) % filledPhotos.length;
        setLightboxId(filledPhotos[nextIdx].id);
      } else if (e.key === 'ArrowLeft' && filledPhotos.length > 1) {
        const prevIdx = (activeLightboxIndex - 1 + filledPhotos.length) % filledPhotos.length;
        setLightboxId(filledPhotos[prevIdx].id);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [lightboxId, activeLightboxIndex, filledPhotos]);

  const triggerFilePicker = (id: string) => {
    setTargetIdForUpload(id);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
      fileInputRef.current.click();
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !targetIdForUpload) return;

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onUpdatePhoto(targetIdForUpload, reader.result);
        setUploadNotice('Photo preview updated');
        setTimeout(() => setUploadNotice(null), 2400);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleFrameClick = (item: PolaroidItem) => {
    if (item.imageSrc) {
      setLightboxId(item.id);
    } else {
      triggerFilePicker(item.id);
    }
  };

  return (
    <section
      id="little-polaroids"
      ref={ref}
      className={`reveal-section px-5 py-14 sm:px-8 sm:py-20 ${isVisible ? 'is-visible' : ''}`}
    >
      <div className="mx-auto flex w-full max-w-[1040px] flex-col gap-8 sm:gap-12">
        {/* Section header */}
        <div className="mx-auto flex max-w-[460px] flex-col items-center gap-2 text-center">
          <p className="font-accent text-[25px] min-[360px]:text-[28px] leading-[1.25] font-normal text-[#89475a]">
            {content.kicker}
          </p>
          <h2 className="font-display text-balance text-[24px] min-[360px]:text-[26px] sm:text-[32px] leading-[1.25] font-medium text-[#493c3c]">
            {content.heading}
          </h2>
          <p className="font-body pt-1 text-[15px] leading-[1.55] font-normal text-[#705f5c]">
            {content.subtitle}
          </p>
          {uploadNotice && (
            <p
              role="status"
              className="font-body mt-1 rounded-full border border-[#ecdedb] bg-[#f9e4e9] px-3 py-1 text-[12px] font-medium text-[#89475a]"
            >
              {uploadNotice}
            </p>
          )}
        </div>

        {/* Hidden file input for local browser photo preview */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="sr-only"
          aria-label="Choose a photo for this polaroid frame"
        />

        {/* 6 Polaroid frames grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {content.items.map((item, idx) => {
            const isLiked = Boolean(likedIds[item.id]);
            const tiltClass =
              idx % 3 === 0
                ? 'lg:-rotate-[0.8deg] lg:hover:rotate-0'
                : idx % 3 === 2
                  ? 'lg:rotate-[0.8deg] lg:hover:rotate-0'
                  : '';

            const tapePositionClass =
              idx === 0
                ? 'left-8 -rotate-3 border-[#dce1d7] bg-[#ebf0e6]'
                : idx === 1
                  ? 'right-6 rotate-2 border-[#ecdedb] bg-[#f9e4e9]'
                  : idx === 4
                    ? 'left-1/2 -translate-x-1/2 -rotate-1 border-[#ecdedb] bg-[#f9e4e9]'
                    : 'right-7 rotate-3 border-[#dce1d7] bg-[#ebf0e6]';

            return (
              <article
                key={item.id}
                className={`polaroid-card relative flex flex-col px-4 pb-6 pt-4 transition-transform duration-300 ${tiltClass}`}
              >
                {/* Decorative pastel washi tape strip matching Figma cards 1, 2, 5, 6 */}
                {item.tapeTone && item.tapeTone !== 'none' && (
                  <div
                    className={`pointer-events-none absolute -top-2.5 h-[18px] w-[56px] rounded-[6px] border ${tapePositionClass}`}
                    aria-hidden="true"
                  />
                )}

                {/* 4:3 Photo slot / uploaded image */}
                <button
                  type="button"
                  onClick={() => handleFrameClick(item)}
                  aria-label={
                    item.imageSrc
                      ? `Preview ${item.slotLabel}`
                      : `${item.slotLabel} — choose an image from your device`
                  }
                  className="group relative flex aspect-[4/3] w-full cursor-pointer items-center justify-center overflow-hidden rounded-[6px] border border-[#dfc8c3] bg-[#fbf0f2] p-4 transition-colors hover:border-[#89475a]/50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#89475a]"
                >
                  {item.imageSrc ? (
                    <>
                      <img
                        src={item.imageSrc}
                        alt={item.imageAlt || item.caption}
                        className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                      <span className="font-body relative z-10 rounded-full bg-[#fffcfa]/90 px-3 py-1 text-[12px] font-medium text-[#493c3c] opacity-0 shadow-xs backdrop-blur-xs transition-opacity group-hover:opacity-100">
                        View or replace
                      </span>
                    </>
                  ) : (
                    <div className="flex flex-col items-center gap-1.5 text-center">
                      <CameraIcon className="transition-transform duration-200 group-hover:scale-105" />
                      <span className="font-body text-[12px] font-medium text-[#705f5c]">
                        {item.slotLabel}
                      </span>
                    </div>
                  )}
                </button>

                {/* Caption row underneath */}
                <div className="flex items-start justify-between gap-2 pt-4">
                  <div className="min-w-0 flex-1">
                    <EditableTextBlock
                      value={item.caption}
                      onChange={(next) => onUpdateCaption(item.id, next)}
                      multiline={false}
                      ariaLabel={`Caption for photo ${idx + 1}`}
                      className="font-accent text-[20px] min-[360px]:text-[22px] leading-[1.3] font-normal text-[#493c3c]"
                    />
                  </div>

                  {item.hasHeart && (
                    <button
                      type="button"
                      onClick={() => onToggleLike(item.id)}
                      aria-pressed={isLiked}
                      aria-label={isLiked ? 'Unlike memory' : 'Mark memory as favorite'}
                      className="font-accent inline-flex min-h-[34px] min-w-[34px] shrink-0 cursor-pointer items-center justify-center rounded-full text-[22px] leading-none text-[#89475a] transition-transform duration-200 hover:scale-110 hover:bg-[#fbf0f2] active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#89475a]"
                    >
                      {isLiked ? '♥' : '♡'}
                    </button>
                  )}
                </div>

                {/* Subtle quick-replace link when image is loaded */}
                {item.imageSrc && (
                  <div className="mt-2 flex items-center justify-between border-t border-[#efe0da]/70 pt-2">
                    <button
                      type="button"
                      onClick={() => triggerFilePicker(item.id)}
                      className="font-body cursor-pointer text-[12px] font-medium text-[#89475a] hover:underline"
                    >
                      Replace photo
                    </button>
                    <button
                      type="button"
                      onClick={() => onUpdatePhoto(item.id, undefined)}
                      className="font-body cursor-pointer text-[12px] font-medium text-[#705f5c] hover:text-[#493c3c]"
                    >
                      Reset frame
                    </button>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>

      {/* Lightbox modal for viewing uploaded photos */}
      {activeLightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Polaroid photo preview"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#493c3c]/60 p-4 backdrop-blur-xs"
          onClick={() => setLightboxId(null)}
        >
          <div
            className="polaroid-card relative w-full max-w-[520px] p-4 pb-6 sm:p-5 sm:pb-7"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[6px] border border-[#dfc8c3] bg-[#fbf0f2]">
              <img
                src={activeLightboxItem.imageSrc}
                alt={activeLightboxItem.caption}
                className="h-full w-full object-contain bg-[#fff9f5]"
              />
            </div>

            <p className="font-accent pt-4 text-[22px] leading-[1.3] text-[#493c3c]">
              {activeLightboxItem.caption}
            </p>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#efe0da] pt-3">
              <div className="flex items-center gap-2">
                {filledPhotos.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() => {
                        const prevIdx =
                          (activeLightboxIndex - 1 + filledPhotos.length) % filledPhotos.length;
                        setLightboxId(filledPhotos[prevIdx].id);
                      }}
                      className="font-body min-h-[38px] cursor-pointer rounded-full border border-[#efe0da] bg-[#fff9f5] px-4 text-[13px] font-medium text-[#493c3c] hover:border-[#dfc8c3]"
                    >
                      ← Prev
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        const nextIdx = (activeLightboxIndex + 1) % filledPhotos.length;
                        setLightboxId(filledPhotos[nextIdx].id);
                      }}
                      className="font-body min-h-[38px] cursor-pointer rounded-full border border-[#efe0da] bg-[#fff9f5] px-4 text-[13px] font-medium text-[#493c3c] hover:border-[#dfc8c3]"
                    >
                      Next →
                    </button>
                  </>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const id = activeLightboxItem.id;
                    setLightboxId(null);
                    triggerFilePicker(id);
                  }}
                  className="font-body min-h-[38px] cursor-pointer rounded-full border border-[#dfc8c3] bg-[#fbf0f2] px-4 text-[13px] font-medium text-[#89475a]"
                >
                  Replace
                </button>
                <button
                  type="button"
                  onClick={() => setLightboxId(null)}
                  className="font-body min-h-[38px] cursor-pointer rounded-full bg-[#89475a] px-4 text-[13px] font-medium text-white"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
