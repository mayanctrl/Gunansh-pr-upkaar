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
    {/* Stem */}
    <path
      d="M20 21C19.6 28.5 19.8 36.5 21 44"
      stroke="#7D8F6D"
      strokeWidth="1.6"
      strokeLinecap="round"
    />
    {/* Left leaf */}
    <path
      d="M20 38C15 35 12 29.5 12.5 24.5C15.5 27.5 18 32 20 36.5"
      fill="#EBF0E6"
      stroke="#7D8F6D"
      strokeWidth="1.35"
      strokeLinejoin="round"
    />
    {/* Right leaf */}
    <path
      d="M20.3 39C24.8 36 27.8 31 27.5 26.2C24.5 28.8 22 33.2 20.3 37.5"
      fill="#EBF0E6"
      stroke="#7D8F6D"
      strokeWidth="1.35"
      strokeLinejoin="round"
    />
    {/* Outer petals */}
    <path
      d="M20 22C13.8 22 10.5 17 11.4 9.5C14.8 10.6 17.5 13 20 16.5C22.5 13 25.2 10.6 28.6 9.5C29.5 17 26.2 22 20 22Z"
      fill="#F8DDE3"
      stroke="#89475A"
      strokeWidth="1.4"
      strokeLinejoin="round"
    />
    {/* Center petal */}
    <path
      d="M20 22C16.6 20 15.6 13.8 20 6C24.4 13.8 23.4 20 20 22Z"
      fill="#F3C9D4"
      stroke="#89475A"
      strokeWidth="1.4"
      strokeLinejoin="round"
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
      fillOpacity="0.7"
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

export const CameraIcon: React.FC<IconProps> = ({ className = '' }) => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M4 8.5C4 7.4 4.9 6.5 6 6.5H8L9.5 4.5H14.5L16 6.5H18C19.1 6.5 20 7.4 20 8.5V17.5C20 18.6 19.1 19.5 18 19.5H6C4.9 19.5 4 18.6 4 17.5V8.5Z"
      stroke="#89475A"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <circle cx="12" cy="13" r="3.2" stroke="#89475A" strokeWidth="1.5" />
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
