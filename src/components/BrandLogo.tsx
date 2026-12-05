import React from 'react';
import { BRAND } from '../data/brand';

type BrandLogoSize = 'sm' | 'md' | 'lg';

/**
 * The artwork is cream line work on transparency, so it needs a dark backdrop to
 * stay visible on the cream page surfaces. `primary` matches the light page
 * chrome, `deep` matches the footer's darker teal panel. A thin circular border
 * sits flush on the frame edge for definition.
 */
type BrandLogoTone = 'primary' | 'deep';

const FRAME_SIZE: Record<BrandLogoSize, string> = {
  sm: 'w-9 h-9',
  md: 'w-10 h-10 sm:w-11 sm:h-11',
  lg: 'w-12 h-12',
};

/** Minimal inner spacing so the trimmed artwork fills the disc cleanly. */
const MARK_INSET = 'p-0';

const FRAME_TONE: Record<BrandLogoTone, string> = {
  primary: 'bg-primary border-primary/30',
  deep: 'bg-primary-deep border-primary-fixed/20',
};

export interface BrandLogoProps {
  size?: BrandLogoSize;
  tone?: BrandLogoTone;
  lang?: 'en' | 'ar';
  /** Decorative marks sit next to text that already names the brand. */
  decorative?: boolean;
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  size = 'md',
  tone = 'primary',
  lang = 'en',
  decorative = false,
  className = '',
}) => (
  <span
    dir="auto"
    className={`inline-flex items-center justify-center rounded-full overflow-hidden shrink-0 shadow-sm border aspect-square ${FRAME_SIZE[size]} ${FRAME_TONE[tone]} ${className}`}
  >
    <img
      src={BRAND.logoSmall}
      width={256}
      height={256}
      fetchPriority={size === 'md' || size === 'lg' ? 'high' : 'auto'}
      alt={decorative ? '' : lang === 'ar' ? BRAND.logoAltAr : BRAND.logoAltEn}
      aria-hidden={decorative || undefined}
      draggable={false}
      decoding="async"
      className={`w-full h-full object-contain select-none scale-[1.08] ${MARK_INSET}`}
    />
  </span>
);
