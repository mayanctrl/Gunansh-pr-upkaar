import React from 'react';
import { TulipEmblem } from './TulipIcons';

interface FooterProps {
  text: string;
  hasCustomizations: boolean;
  onResetAll: () => void;
}

export const Footer: React.FC<FooterProps> = ({ text, hasCustomizations, onResetAll }) => (
  <footer className="flex flex-col items-center gap-4 px-5 py-8 text-center sm:px-8 sm:py-10">
    <div className="flex items-center justify-center gap-4">
      <span className="h-px w-12 bg-[#dfc8c3]" aria-hidden="true" />
      <TulipEmblem width={20} height={24} />
      <span className="h-px w-12 bg-[#dfc8c3]" aria-hidden="true" />
    </div>

    <p className="font-body text-[15px] leading-[1.5] font-normal text-[#705f5c]">{text}</p>

    {hasCustomizations && (
      <button
        type="button"
        onClick={onResetAll}
        className="font-body cursor-pointer text-[12px] font-medium text-[#705f5c] underline underline-offset-2 hover:text-[#89475a]"
      >
        Reset personalized notes & photos
      </button>
    )}
  </footer>
);
