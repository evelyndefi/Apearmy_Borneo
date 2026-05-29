import React, { useState } from 'react';

interface OptimizedImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackIcon?: string | React.ReactNode;
  fallbackText?: string;
  aspectRatioClassName?: string; // e.g. "aspect-video", "aspect-square", "aspect-portrait"
}

export function OptimizedImage({
  src,
  alt,
  className = '',
  fallbackIcon = '🦍',
  fallbackText = 'APE ARMY Security Layer',
  aspectRatioClassName = '',
}: OptimizedImageProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  return (
    <div className={`relative overflow-hidden bg-brand-surface2 border border-brand-line/50 rounded-lg group ${aspectRatioClassName}`}>
      {/* SKELETON LOADER SCREEN */}
      {!isLoaded && !hasError && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-brand-surface animate-pulse">
          <div className="text-xl animate-bounce">{fallbackIcon}</div>
          <span className="font-mono text-[7px] tracking-[0.2em] text-brand-muted2 uppercase mt-2">
            INITIALIZING ASSETS...
          </span>
        </div>
      )}

      {/* FALLBACK FALLBACK VIEW (LOAD ERRORS) */}
      {hasError ? (
        <div className="absolute inset-0 flex flex-col items-center justify-center p-4 bg-[radial-gradient(ellipse,_var(--glow-g),transparent_80%)] text-center">
          <div className="text-3xl filter drop-shadow-[0_0_8px_rgba(16,185,129,0.3)] transition-transform duration-300 group-hover:scale-110">
            {fallbackIcon}
          </div>
          <span className="font-mono text-[8px] tracking-widest text-brand-muted2 uppercase mt-3 select-none">
            {alt}
          </span>
          {fallbackText && (
            <span className="text-[9px] font-sans text-brand-muted/40 max-w-[200px] leading-normal mt-1.5 font-light">
              {fallbackText}
            </span>
          )}
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          referrerPolicy="no-referrer"
          onLoad={() => setIsLoaded(true)}
          onError={() => setHasError(true)}
          className={`w-full h-full object-cover transition-all duration-500 group-hover:scale-105 ${
            isLoaded ? 'opacity-100' : 'opacity-0'
          } ${className}`}
        />
      )}

      {/* SUBTLE BRANDING GLASS PANEL OVERLAY */}
      <div className="absolute bottom-2 left-2 bg-brand-bg/75 backdrop-blur-md border border-brand-line/60 px-2 py-0.5 rounded text-[7px] font-mono tracking-wider uppercase text-brand-muted2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
        Verify Ledger
      </div>
    </div>
  );
}
