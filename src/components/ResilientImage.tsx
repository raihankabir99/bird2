import React, { useEffect, useState } from 'react';
import { ImageOff } from 'lucide-react';

interface ImageAssetMeta {
  width: number;
  height: number;
  src640?: string;
  fullWidth?: number;
}

const IMAGE_ASSET_META: Record<string, ImageAssetMeta> = {
  '/src/assets/images/scarlet-macaw-al-hofuf.webp': {
    width: 896,
    height: 1200,
    src640: '/src/assets/images/scarlet-macaw-al-hofuf-640w.webp',
    fullWidth: 896,
  },
  '/src/assets/images/african-grey-parrot-al-hofuf.webp': {
    width: 896,
    height: 1200,
    src640: '/src/assets/images/african-grey-parrot-al-hofuf-640w.webp',
    fullWidth: 896,
  },
  '/src/assets/images/sun-conure-parrot-al-hofuf.webp': {
    width: 896,
    height: 1200,
    src640: '/src/assets/images/sun-conure-parrot-al-hofuf-640w.webp',
    fullWidth: 896,
  },
  '/src/assets/images/teak-brass-bird-aviary-cage.webp': {
    width: 1200,
    height: 896,
    src640: '/src/assets/images/teak-brass-bird-aviary-cage-640w.webp',
    fullWidth: 1200,
  },
  '/src/assets/images/organic-avian-pellets-nutrition.webp': {
    width: 1200,
    height: 896,
    src640: '/src/assets/images/organic-avian-pellets-nutrition-640w.webp',
    fullWidth: 1200,
  },
  '/src/assets/images/bird-lovers-boutique-al-hofuf.webp': {
    width: 1200,
    height: 670,
    src640: '/src/assets/images/bird-lovers-boutique-al-hofuf-640w.webp',
    fullWidth: 1200,
  },
  '/src/assets/images/bird-lovers-al-hofuf-map.webp': {
    width: 512,
    height: 512,
  },
  '/src/assets/images/colorful-guppy-aquarium-fish.webp': {
    width: 1200,
    height: 896,
    src640: '/src/assets/images/colorful-guppy-aquarium-fish-640w.webp',
    fullWidth: 1200,
  },
  '/src/assets/images/neon-tetra-small-aquarium-fish.webp': {
    width: 1200,
    height: 896,
    src640: '/src/assets/images/neon-tetra-small-aquarium-fish-640w.webp',
    fullWidth: 1200,
  },
  '/src/assets/images/sunburst-platy-aquarium-fish.webp': {
    width: 1200,
    height: 896,
    src640: '/src/assets/images/sunburst-platy-aquarium-fish-640w.webp',
    fullWidth: 1200,
  },
  '/src/assets/images/crown-tail-betta-aquarium-fish.webp': {
    width: 1200,
    height: 896,
    src640: '/src/assets/images/crown-tail-betta-aquarium-fish-640w.webp',
    fullWidth: 1200,
  },
  '/src/assets/images/hermanns-tortoise-care.webp': {
    width: 1200,
    height: 896,
    src640: '/src/assets/images/hermanns-tortoise-care-640w.webp',
    fullWidth: 1200,
  },
  '/src/assets/images/african-sulcata-tortoise-care.webp': {
    width: 1200,
    height: 896,
    src640: '/src/assets/images/african-sulcata-tortoise-care-640w.webp',
    fullWidth: 1200,
  },
  '/src/assets/images/black-sailfin-molly-aquarium-fish.svg': {
    width: 800,
    height: 600,
  },
  '/src/assets/images/harlequin-rasbora-aquarium-fish.svg': {
    width: 800,
    height: 600,
  },
};

interface ResilientImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  fallbackLabel?: string;
  priority?: boolean;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  fallbackLabel,
  priority = false,
  sizes,
  loading,
  decoding,
  fetchPriority,
  width,
  height,
  ...rest
}) => {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-surface-container text-primary/65 p-6 text-center ${className}`}
      >
        <ImageOff className="w-8 h-8 mb-2 text-primary/45" aria-hidden="true" />
        <span className="text-xs font-medium tracking-wide text-on-surface-variant">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  const meta = IMAGE_ASSET_META[src];
  const computedSrcSet =
    meta?.src640 && meta?.fullWidth
      ? `${meta.src640} 640w, ${src} ${meta.fullWidth}w`
      : undefined;

  return (
    <img
      src={src}
      srcSet={computedSrcSet}
      sizes={
        computedSrcSet
          ? sizes || '(max-width: 640px) 92vw, (max-width: 1024px) 48vw, 600px'
          : sizes
      }
      width={width ?? meta?.width}
      height={height ?? meta?.height}
      alt={alt}
      loading={loading ?? (priority ? 'eager' : 'lazy')}
      decoding={decoding ?? (priority ? 'sync' : 'async')}
      fetchPriority={fetchPriority ?? (priority ? 'high' : 'auto')}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
      {...rest}
    />
  );
};
