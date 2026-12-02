import { useEffect, useRef, useState } from 'react';
import { Camera } from 'lucide-react';

interface ResponsiveImageProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  fallbackLabel?: string;
  variant?: 'light' | 'dark';
}

export function ResponsiveImage({
  src,
  alt,
  className = '',
  imgClassName = 'object-center',
  fallbackLabel,
  variant = 'light',
}: ResponsiveImageProps) {
  const [status, setStatus] = useState<'loading' | 'loaded' | 'error'>('loading');
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    setStatus('loading');
    const img = imgRef.current;
    if (img && img.complete) {
      if (img.naturalWidth > 0) {
        setStatus('loaded');
      } else {
        setStatus('error');
      }
    }
  }, [src]);

  const isDark = variant === 'dark';
  const displayPath = src.replace(/^\.\//, '');

  return (
    <div
      role={status !== 'loaded' ? 'img' : undefined}
      aria-label={status !== 'loaded' ? alt : undefined}
      className={`relative overflow-hidden flex flex-col items-center justify-center text-center select-none ${
        isDark
          ? 'bg-[#182820] text-[#E6ECE7]'
          : 'bg-[#EBF0EC] text-[#18221D]'
      } ${className}`}
    >
      <div
        aria-hidden="true"
        className="flex flex-col items-center justify-center px-6 py-8 pb-12"
      >
        <div
          className={`w-11 h-11 rounded-full flex items-center justify-center mb-3 border ${
            isDark
              ? 'bg-[#1F342A] border-[#2E4A3C] text-[#F59E0B]'
              : 'bg-white border-[#D3DDD5] text-[#1B4D3E]'
          }`}
        >
          <Camera className="w-5 h-5" strokeWidth={1.75} />
        </div>
        <span
          className={`font-display text-sm font-semibold ${
            isDark ? 'text-white' : 'text-[#111C17]'
          }`}
        >
          Photo coming soon
        </span>
        {fallbackLabel && (
          <span
            className={`mt-1 text-xs max-w-[26ch] ${
              isDark ? 'text-[#B4C1B8]' : 'text-[#526058]'
            }`}
          >
            {fallbackLabel}
          </span>
        )}
        <span
          className={`mt-2 font-mono text-[11px] ${
            isDark ? 'text-[#8FA396]' : 'text-[#64736A]'
          }`}
        >
          {displayPath}
        </span>
      </div>

      {status !== 'error' && (
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="eager"
          onLoad={(e) => {
            if (e.currentTarget.naturalWidth > 0) {
              setStatus('loaded');
            } else {
              setStatus('error');
            }
          }}
          onError={() => setStatus('error')}
          className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-200 ${imgClassName} ${
            status === 'loaded' ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        />
      )}
    </div>
  );
}
