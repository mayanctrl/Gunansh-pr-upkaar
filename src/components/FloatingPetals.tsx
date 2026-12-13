import React from 'react';
import { PetalSparkleIcon } from './TulipIcons';

interface FloatingAmbientButtonProps {
  active: boolean;
  onToggle: () => void;
}

export const FloatingAmbientButton: React.FC<FloatingAmbientButtonProps> = ({
  active,
  onToggle,
}) => (
  <div className="fixed right-4 top-4 z-40 sm:right-6 sm:top-6">
    <button
      type="button"
      onClick={onToggle}
      aria-pressed={active}
      aria-label={active ? 'Pause floating tulip petals' : 'Show gentle floating tulip petals'}
      title={active ? 'Petals on — tap to pause' : 'Tap for gentle petals'}
      className={`flex size-[44px] items-center justify-center rounded-full border transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#89475a] ${
        active
          ? 'border-[#89475a]/40 bg-[#fbf0f2] shadow-sm'
          : 'border-[#efe0da] bg-[#fffcfa] hover:border-[#dfc8c3] hover:bg-[#fbf0f2]/60'
      }`}
    >
      <PetalSparkleIcon
        className={`transition-transform duration-300 ${active ? 'scale-110 rotate-12' : ''}`}
      />
    </button>
  </div>
);

const PETALS = [
  { left: '8%', duration: '11s', delay: '0s', size: 14 },
  { left: '22%', duration: '13s', delay: '2.5s', size: 12 },
  { left: '41%', duration: '10s', delay: '1.2s', size: 15 },
  { left: '63%', duration: '12.5s', delay: '3.6s', size: 13 },
  { left: '79%', duration: '11.5s', delay: '0.8s', size: 14 },
  { left: '91%', duration: '13.5s', delay: '4.1s', size: 11 },
];

export const FloatingPetalsOverlay: React.FC<{ active: boolean }> = ({ active }) => {
  if (!active) return null;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-30 overflow-hidden"
      aria-hidden="true"
    >
      {PETALS.map((petal, idx) => (
        <svg
          key={idx}
          width={petal.size}
          height={petal.size * 1.3}
          viewBox="0 0 16 20"
          fill="none"
          className="animate-petal-fall absolute -top-6"
          style={
            {
              left: petal.left,
              '--fall-duration': petal.duration,
              '--fall-delay': petal.delay,
            } as React.CSSProperties
          }
        >
          <path
            d="M8 1C11.8 5.2 13.5 10.6 8 19C2.5 10.6 4.2 5.2 8 1Z"
            fill={idx % 2 === 0 ? '#F8DDE3' : '#F4C9D4'}
            fillOpacity="0.85"
            stroke="#DFC8C3"
            strokeWidth="0.8"
          />
        </svg>
      ))}
    </div>
  );
};
