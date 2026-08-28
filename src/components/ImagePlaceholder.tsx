import React, { useState, useEffect } from 'react';
import { Image as ImageIcon, ZoomIn, X } from 'lucide-react';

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
  const [isEnlarged, setIsEnlarged] = useState(false);

  // Close lightbox on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isEnlarged) {
        setIsEnlarged(false);
      }
    };
    if (isEnlarged) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isEnlarged]);

  const aspectClasses = {
    video: 'aspect-[16/10] sm:aspect-[16/9]',
    square: 'aspect-square',
    wide: 'aspect-[21/9]',
    tall: 'aspect-[4/5]',
    auto: 'h-auto',
  }[aspectRatio];

  return (
    <>
      <div className={`group relative overflow-hidden rounded-2xl bg-surface border border-border-dark transition-all duration-300 hover:border-yellow-brand/70 hover:shadow-glow-yellow-sm ${className}`}>
        {/* Decorative Outer Outline */}
        <div className="absolute inset-0 rounded-2xl border border-white/5 pointer-events-none z-10" />

        {/* Floating Badge */}
        {badge && (
          <div className="absolute top-3 left-3 z-20 pointer-events-none">
            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold tracking-wider uppercase bg-yellow-brand text-black shadow-md">
              {badge}
            </span>
          </div>
        )}

        {/* Image Container with Click to Enlarge */}
        <div
          onClick={() => !hasError && !isLoading && setIsEnlarged(true)}
          className={`relative w-full ${aspectClasses} overflow-hidden bg-charcoal flex items-center justify-center cursor-pointer`}
          title="Click to enlarge image"
        >
          {isLoading && !hasError && (
            <div className="absolute inset-0 flex items-center justify-center bg-charcoal/80 animate-pulse z-0">
              <div className="w-8 h-8 rounded-full border-2 border-yellow-brand border-t-transparent animate-spin" />
            </div>
          )}

          {!hasError ? (
            <>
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

              {/* Hover overlay hint */}
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-10 backdrop-blur-[2px]">
                <div className="px-3.5 py-2 rounded-xl bg-charcoal/90 border border-yellow-brand text-yellow-brand text-xs font-extrabold flex items-center gap-2 shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <ZoomIn className="w-4 h-4" />
                  <span>Click to Enlarge</span>
                </div>
              </div>
            </>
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
            <span className="truncate max-w-[80%]">{caption}</span>
            <span className="text-[10px] text-yellow-brand uppercase tracking-wider font-semibold shrink-0">Evidence</span>
          </div>
        )}
      </div>

      {/* Full-Screen Lightbox Modal */}
      {isEnlarged && (
        <div
          onClick={() => setIsEnlarged(false)}
          className="fixed inset-0 z-[200] bg-black/95 backdrop-blur-md flex flex-col items-center justify-center p-4 sm:p-8 animate-fadeIn select-none"
        >
          {/* Top Bar */}
          <div className="w-full max-w-6xl flex items-center justify-between pb-4 z-50">
            <div className="flex items-center gap-3">
              {badge && (
                <span className="px-3 py-1 rounded-full text-xs font-black bg-yellow-brand text-black uppercase tracking-wider">
                  {badge}
                </span>
              )}
              <span className="text-sm font-bold text-offwhite truncate">
                {caption || alt}
              </span>
            </div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                setIsEnlarged(false);
              }}
              className="p-2.5 rounded-xl bg-surface hover:bg-surface-elevated border border-border-dark text-offwhite hover:text-yellow-brand transition-colors flex items-center gap-1.5 text-xs font-bold"
              title="Close (Esc)"
            >
              <X className="w-5 h-5" />
              <span className="hidden sm:inline">Close</span>
            </button>
          </div>

          {/* Large Image Frame */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-6xl max-h-[85vh] rounded-2xl overflow-hidden border-2 border-yellow-brand/60 shadow-2xl bg-charcoal flex items-center justify-center"
          >
            <img
              src={src}
              alt={alt}
              className="w-auto h-auto max-w-full max-h-[80vh] object-contain rounded-xl"
            />
          </div>

          {/* Bottom Hint */}
          <div className="text-xs text-muted pt-3">
            Press <kbd className="px-2 py-0.5 bg-surface border border-border-dark rounded text-yellow-brand font-mono">ESC</kbd> or click outside to close
          </div>
        </div>
      )}
    </>
  );
};
