import { useState } from 'react';
import { Dumbbell } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  dark?: boolean;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'SP FIT Studio',
  dark = false,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center gap-3 ${
          dark
            ? 'bg-gradient-to-br from-obsidian via-dark-surface-container-low to-dark-surface-container-high text-champagne-light'
            : 'bg-gradient-to-br from-light-surface-container-low via-light-surface-container to-light-surface-container-high text-light-secondary'
        } ${className}`}
      >
        <Dumbbell className="h-8 w-8 opacity-60" aria-hidden="true" />
        <span className="font-headline text-sm tracking-wide opacity-80">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
