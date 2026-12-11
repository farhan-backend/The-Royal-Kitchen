import React, { useEffect, useState } from 'react';
import { Utensils } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  fallbackTitle?: string;
  className?: string;
  loading?: 'lazy' | 'eager';
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  fallbackTitle,
  className = '',
  loading = 'lazy',
}) => {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [src]);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#1C1915] via-[#14120F] to-[#0D0C0A] text-[#E6DEC8] p-6 text-center select-none ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="w-11 h-11 rounded-full border border-[#C89D54]/40 flex items-center justify-center mb-3 text-[#C89D54]">
          <Utensils className="w-5 h-5" />
        </div>
        <span className="font-display text-sm tracking-wide text-[#F7F3EB]">
          {fallbackTitle || alt}
        </span>
        <span className="text-xs text-[#A39B8B] mt-1">The Royal Kitchen</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
