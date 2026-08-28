import React, { useState } from 'react';
import { Image as ImageIcon } from 'lucide-react';

interface ImagePlaceholderProps {
  src: string;
  alt: string;
  className?: string;
  aspectRatio?: 'video' | 'square' | 'wide' | 'tall' | 'auto';
  caption?: string;
  badge?: string;
  priority?: boolean;
}

export const ImagePlaceholder: React.FC<ImagePlaceholderProps> = ({
  src,
  alt,
  className = '',
  aspectRatio = 'video',
  caption,
  badge,
  priority = false,
}) => {
  const [hasError, setHasError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const aspectClasses = {
    video: 'aspect-[16/10] sm:aspect-[16/9]',
    square: 'aspect-square',
    wide: 'aspect-[21/9]',
    tall: 'aspect-[4/5]',
    auto: 'h-auto',
  }[aspectRatio];

  return (
    <div className={`group relative overflow-hidden rounded-2xl bg-surface border border-border-dark transition-all duration-300 hover:border-yellow-brand/40 ${className}`}>
      {/* Decorative Outer Outline */}
      <div className="absolute inset-0 rounded-2xl border border-white/5 pointer-events-none z-10" />

      {/* Floating Badge */}
      {badge && (
        <div className="absolute top-3 left-3 z-20">
          <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold tracking-wider uppercase bg-yellow-brand text-black shadow-md">
            {badge}
          </span>
        </div>
      )}

      {/* Image Container */}
      <div className={`relative w-full ${aspectClasses} overflow-hidden bg-charcoal flex items-center justify-center`}>
        {isLoading && !hasError && (
          <div className="absolute inset-0 flex items-center justify-center bg-charcoal/80 animate-pulse z-0">
            <div className="w-8 h-8 rounded-full border-2 border-yellow-brand border-t-transparent animate-spin" />
          </div>
        )}

        {!hasError ? (
          <img
            src={src}
            alt={alt}
            loading={priority ? 'eager' : 'lazy'}
            onLoad={() => setIsLoading(false)}
            onError={() => {
              setHasError(true);
              setIsLoading(false);
            }}
            className={`w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105 ${
              isLoading ? 'opacity-0' : 'opacity-100'
            }`}
          />
        ) : (
          /* High-Contrast Fallback Graphic */
          <div className="flex flex-col items-center justify-center p-6 text-center w-full h-full bg-surface-elevated/80 border border-yellow-brand/20">
            <div className="w-12 h-12 rounded-full bg-yellow-brand/10 border border-yellow-brand/30 flex items-center justify-center text-yellow-brand mb-3">
              <ImageIcon className="w-6 h-6" />
            </div>
            <p className="text-sm font-bold text-offwhite mb-1">{alt || 'Activity Photo'}</p>
            <p className="text-xs text-muted max-w-xs">
              Replace file at <code className="text-yellow-brand/90 text-[11px] font-mono">{src}</code>
            </p>
          </div>
        )}
      </div>

      {/* Optional Caption */}
      {caption && (
        <div className="p-3.5 bg-surface/90 border-t border-border-dark text-xs text-muted font-medium flex items-center justify-between">
          <span>{caption}</span>
          <span className="text-[10px] text-yellow-brand uppercase tracking-wider font-semibold">Evidence</span>
        </div>
      )}
    </div>
  );
};

