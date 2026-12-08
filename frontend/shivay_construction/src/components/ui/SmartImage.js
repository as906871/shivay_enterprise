import { useState } from 'react';
import { imageSrc } from '../../lib/api';

/** Lazy image with a soft placeholder, fade-in on load, and a drawn fallback if it fails. */
export default function SmartImage({ src, alt = '', className = '', imgClassName = '', eager = false }) {
  const [loaded, setLoaded] = useState(false);
  const [failed, setFailed] = useState(false);
  const url = imageSrc(src);

  return (
    <div className={`relative overflow-hidden bg-stone-dark ${className}`}>
      {url && !failed ? (
        <img
          src={url}
          alt={alt}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          className={`h-full w-full object-cover transition-opacity duration-700 ${loaded ? 'opacity-100' : 'opacity-0'} ${imgClassName}`}
        />
      ) : (
        <div className="bg-blueprint absolute inset-0 flex items-center justify-center">
          <svg viewBox="0 0 64 48" className="w-16 text-ink/20" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M6 42 L32 8 L58 42 Z" />
            <path d="M22 42 V30 H42 V42" />
          </svg>
        </div>
      )}
    </div>
  );
}
