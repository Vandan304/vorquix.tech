import React from 'react';
import horizontalLogo from '../assets/brand/vorqix-logo-horizontal.png';
import badgeLogo from '../assets/brand/vorqix-logo-badge.png';
import markLogo from '../assets/brand/vorqix-mark.png';

export default function VorquixLogo({
  variant = 'horizontal',
  size = 'md',
  className = '',
}) {
  const heightClass =
    variant === 'badge'
      ? size === 'sm'
        ? 'h-14 w-14'
        : size === 'lg'
        ? 'h-24 w-24'
        : 'h-20 w-20'
      : variant === 'mark'
      ? size === 'sm'
        ? 'h-8 w-8'
        : size === 'lg'
        ? 'h-12 w-12'
        : 'h-10 w-10'
      : size === 'sm'
      ? 'h-9 w-auto'
      : size === 'lg'
      ? 'h-14 sm:h-16 w-auto'
      : 'h-10 sm:h-12 w-auto';

  const src =
    variant === 'badge'
      ? badgeLogo
      : variant === 'mark'
      ? markLogo
      : horizontalLogo;

  return (
    <a
      href="#home"
      className={`group inline-flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0060FF] rounded-lg ${className}`}
      aria-label="VORQIX — Your Global IT Partner Home"
    >
      <img
        src={src}
        alt="VORQIX — Innovate • Build • Transform | Your Global IT Partner"
        className={`${heightClass} select-none object-contain transition-transform duration-300 group-hover:scale-[1.02]`}
        draggable="false"
      />
    </a>
  );
}
