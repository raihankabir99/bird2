/**
 * CENTRAL BRAND ASSETS
 * --------------------
 * Single source of truth for the CozyNest logo artwork and its derived sizes.
 * The master artwork is the owner-provided cream cat + bird mark; it is never
 * recoloured or redrawn here — only re-exported at smaller sizes so header,
 * footer and page marks stay crisp without shipping the original 1024px artwork.
 *
 * The mark is a light cream line drawing, so every surface renders it inside a
 * brand-dark circular frame (see `BrandLogo`) and it stays legible on both the
 * light page surfaces and the dark storefront chrome.
 *
 * The provided artwork was drawn on a wide 1024×1024 canvas whose ink only
 * covered ~59% of the width, which made the mark look tiny and soft inside a
 * small disc. The exports below are the same artwork trimmed to its ink bounding
 * box (plus 4% padding), so it now fills ~93% of the frame and stays sharp at
 * 32–48 px without any recolouring or redrawing.
 */
export const BRAND = {
  nameEn: 'CozyNest',
  nameAr: 'كوزي نيست',

  /** 512px export — structured data / share surfaces. */
  logoLarge: '/assets/brand/cozynest-logo-512.png',
  /** 256px export — every in-page render. */
  logoSmall: '/assets/brand/cozynest-logo-256.png',

  logoAltEn: 'CozyNest logo',
  logoAltAr: 'شعار كوزي نيست',
} as const;
