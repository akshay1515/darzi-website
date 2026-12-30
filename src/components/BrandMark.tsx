import React from 'react';

interface BrandWordmarkProps {
  className?: string;
  heightClass?: string;
  src?: string;
  alt?: string;
}

interface BrandEmblemProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  src?: string;
  alt?: string;
}

const DEFAULT_LOGO_SRC = '/assets/aistudio/image_52e94ffa.png';
const DEFAULT_LOGO_ALT = 'Darzi — Har Tailor ka Munshi';

export const BrandEmblem: React.FC<BrandEmblemProps> = ({
  size = 'md',
  className = '',
  src = DEFAULT_LOGO_SRC,
  alt = DEFAULT_LOGO_ALT,
}) => {
  const dims =
    size === 'sm' ? 'h-8 w-8' : size === 'lg' ? 'h-12 w-12' : 'h-10 w-10';

  return (
    <span
      className={`relative inline-flex shrink-0 overflow-hidden ${dims} ${className}`}
      aria-label={alt}
    >
      <img
        src={src}
        alt={alt}
        decoding="async"
        className="h-full max-w-none w-auto select-none object-contain object-left"
      />
    </span>
  );
};

export const BrandWordmark: React.FC<BrandWordmarkProps> = ({
  className = '',
  heightClass = 'h-10',
  src = DEFAULT_LOGO_SRC,
  alt = DEFAULT_LOGO_ALT,
}) => {
  return (
    <img
      src={src}
      alt={alt}
      decoding="async"
      className={`w-auto max-w-none shrink-0 select-none object-contain ${heightClass} ${className}`}
    />
  );
};
