import React from 'react';

interface IconProps {
  className?: string;
}

/** Delicate 5:6 botanical tulip emblem used in stationery headers, CTA, and footer */
export const TulipEmblem: React.FC<IconProps & { width?: number; height?: number }> = ({
  className = '',
  width = 40,
  height = 48,
}) => (
  <svg
    width={width}
    height={height}
    viewBox="0 0 40 48"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M20 21C19.6 28.5 19.8 36.5 21 44"
      stroke="#7D8F6D"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    <path
      d="M20 38C15 35 12 29.5 12.5 24.5C15.5 27.5 18 32 20 36.5"
      fill="#EBF0E6"
      stroke="#7D8F6D"
      strokeWidth="1.35"
      strokeLinejoin="round"
    />
    <path
      d="M20.3 39C24.8 36 27.8 31 27.5 26.2C24.5 28.8 22 33.2 20.3 37.5"
      fill="#EBF0E6"
      stroke="#7D8F6D"
      strokeWidth="1.35"
      strokeLinejoin="round"
    />
    <path
      d="M20 22C13.8 22 10.5 17 11.4 9.5C14.8 10.6 17.5 13 20 16.5C22.5 13 25.2 10.6 28.6 9.5C29.5 17 26.2 22 20 22Z"
      fill="#F8DDE3"
      stroke="#89475A"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
    <path
      d="M20 22C16.6 20 15.6 13.8 20 6C24.4 13.8 23.4 20 20 22Z"
      fill="#F3C9D4"
      stroke="#89475A"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
  </svg>
);

/** Layered botanical tulip cluster for Hero depth & Final Bloom */
export const TulipGardenSilhouette: React.FC<IconProps & { side?: 'left' | 'right' }> = ({
  className = '',
  side = 'left',
}) => (
  <svg
    width="120"
    height="160"
    viewBox="0 0 120 160"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={`${side === 'right' ? '-scale-x-100' : ''} ${className}`}
    aria-hidden="true"
  >
    {/* Tall tulip */}
    <path
      d="M52 152C50 116 54 84 62 56"
      stroke="#8C9E7D"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeOpacity="0.65"
    />
    <path
      d="M52 132C35 120 26 98 28 79C39 92 47 110 52 128"
      fill="#EBF0E6"
      fillOpacity="0.72"
      stroke="#8C9E7D"
      strokeWidth="1.2"
      strokeOpacity="0.6"
    />
    <path
      d="M62 58C48 56 42 44 45 27C52 30 58 37 63 45C68 37 74 30 81 27C84 44 76 56 62 58Z"
      fill="#F8DDE3"
      fillOpacity="0.72"
      stroke="#89475A"
      strokeWidth="1.25"
      strokeOpacity="0.55"
    />
    <path
      d="M62 58C55 52 54 37 63 20C72 37 70 52 62 58Z"
      fill="#F3C9D4"
      fillOpacity="0.78"
      stroke="#89475A"
      strokeWidth="1.25"
      strokeOpacity="0.55"
    />
    {/* Companion bud */}
    <path
      d="M84 152C84 126 88 108 94 90"
      stroke="#8C9E7D"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeOpacity="0.55"
    />
    <path
      d="M94 92C86 90 82 82 84 72C89 74 93 79 95 84C98 79 102 75 106 73C108 83 103 91 94 92Z"
      fill="#F9E4E9"
      fillOpacity="0.8"
      stroke="#89475A"
      strokeWidth="1.15"
      strokeOpacity="0.5"
    />
  </svg>
);

export const PetalSparkleIcon: React.FC<IconProps> = ({ className = '' }) => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M8 1.5C9.4 4.8 11.2 6.6 14.5 8C11.2 9.4 9.4 11.2 8 14.5C6.6 11.2 4.8 9.4 1.5 8C4.8 6.6 6.6 4.8 8 1.5Z"
      fill="#F8DDE3"
      stroke="#89475A"
      strokeWidth="1.25"
      strokeLinejoin="round"
    />
  </svg>
);

export const MiniPetalAccent: React.FC<IconProps & { size?: number }> = ({
  className = '',
  size = 20,
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 20 20"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M10 2.5C13 6 14.5 10.5 10 17.5C5.5 10.5 7 6 10 2.5Z"
      fill="#F8DDE3"
      fillOpacity="0.72"
      stroke="#DFC8C3"
      strokeWidth="1.1"
    />
  </svg>
);

export const ChevronDownIcon: React.FC<IconProps> = ({ className = '' }) => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M4 6L8 10L12 6"
      stroke="#705F5C"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const AppreciationBadgeIcon: React.FC<{
  type: 'smile' | 'world' | 'sparkles' | 'sun';
  className?: string;
}> = ({ type, className = '' }) => {
  const strokeColor = type === 'smile' || type === 'sparkles' ? '#89475A' : '#5F7150';

  if (type === 'smile') {
    return (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
        <circle cx="10" cy="10" r="7.5" stroke={strokeColor} strokeWidth="1.5" />
        <path
          d="M7.2 11.4C7.9 12.6 8.9 13.2 10 13.2C11.1 13.2 12.1 12.6 12.8 11.4"
          stroke={strokeColor}
          strokeWidth="1.5"
          strokeLinecap="round"
        />
        <circle cx="7.5" cy="8.2" r="0.85" fill={strokeColor} />
        <circle cx="12.5" cy="8.2" r="0.85" fill={strokeColor} />
      </svg>
    );
  }

  if (type === 'world') {
    return (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
        <circle cx="10" cy="10" r="7.5" stroke={strokeColor} strokeWidth="1.5" />
        <path d="M2.8 10H17.2" stroke={strokeColor} strokeWidth="1.35" strokeLinecap="round" />
        <ellipse cx="10" cy="10" rx="3.4" ry="7.5" stroke={strokeColor} strokeWidth="1.35" />
      </svg>
    );
  }

  if (type === 'sparkles') {
    return (
      <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
        <path
          d="M10 2.5L11.5 7.5L16.5 9L11.5 10.5L10 15.5L8.5 10.5L3.5 9L8.5 7.5L10 2.5Z"
          stroke={strokeColor}
          strokeWidth="1.45"
          strokeLinejoin="round"
        />
        <path d="M15.5 3.5V6M14.25 4.75H16.75" stroke={strokeColor} strokeWidth="1.3" strokeLinecap="round" />
      </svg>
    );
  }

  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className={className} aria-hidden="true">
      <circle cx="10" cy="10" r="3.6" stroke={strokeColor} strokeWidth="1.5" />
      <path
        d="M10 2.2V4M10 16V17.8M2.2 10H4M16 10H17.8M4.5 4.5L5.8 5.8M14.2 14.2L15.5 15.5M15.5 4.5L14.2 5.8M5.8 14.2L4.5 15.5"
        stroke={strokeColor}
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
};
