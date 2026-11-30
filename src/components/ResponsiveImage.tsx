import { useState } from 'react';
import { Trees } from 'lucide-react';

interface ResponsiveImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackLabel?: string;
}

export function ResponsiveImage({ src, alt, className = '', fallbackLabel }: ResponsiveImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#182820] text-[#E6ECE7] p-6 text-center ${className}`}
      >
        <Trees className="w-8 h-8 text-[#D97706] mb-3" aria-hidden="true" />
        <span className="font-display text-sm font-medium text-[#E6ECE7] max-w-[22ch]">
          {fallbackLabel || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="eager"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
