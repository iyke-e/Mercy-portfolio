import React from 'react';

interface BrandLogoProps {
  size?: number;
  variant?: 'light' | 'dark';
}

export function BrandLogo({ size = 40, variant = 'dark' }: BrandLogoProps) {
  const isDark = variant === 'dark';
  const bg = isDark ? '#2C2623' : '#F6F5F2';
  const primary = isDark ? '#F6F5F2' : '#2C2623';
  const accent = isDark ? '#E2C898' : '#9E783D';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="Mercy Joseph MJ Filmstrip Logo"
      className="shrink-0"
    >
      <rect width="64" height="64" rx="15" fill={bg} />
      {/* Simplified M curving into J (faithful to Mercy's MJ logo) */}
      <path
        d="M11 45V18L24.5 29L38 18V38.5C38 45.2 33.4 49 26.5 49.5C31.2 47.4 33.5 43.8 33.5 38.5V26.5L24.5 34L15.5 26.5V45H11Z"
        fill={primary}
      />
      {/* Play triangle tucked inside the M */}
      <path d="M26 35.5L32.8 39.4L26 43.3V35.5Z" fill={accent} />
      {/* Filmstrip J bar */}
      <path
        d="M42.5 16H51V38C51 47 44.5 52.5 34 52.5C31.5 52.5 29.5 52.1 27.8 51.4C37.5 50.8 42.5 46.2 42.5 38V16Z"
        fill={accent}
      />
      {/* Filmstrip sprocket cutouts */}
      <rect x="44.8" y="19" width="3.9" height="3.6" rx="0.8" fill={bg} />
      <rect x="44.8" y="24.5" width="3.9" height="3.6" rx="0.8" fill={bg} />
      <rect x="44.8" y="30" width="3.9" height="3.6" rx="0.8" fill={bg} />
      <rect x="44.8" y="35.5" width="3.9" height="3.6" rx="0.8" fill={bg} />
    </svg>
  );
}
