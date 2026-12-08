import { SITE } from '../../config';

export function LogoMark({ className = 'h-9 w-9', light = false }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect width="64" height="64" rx="14" fill={light ? '#ECE6DB' : '#1B1D1A'} />
      <path d="M14 46 L32 16 L50 46" fill="none" stroke="#B0532C" strokeWidth="5" strokeLinejoin="round" />
      <path d="M24 46 V36 H40 V46" fill="none" stroke={light ? '#1B1D1A' : '#ECE6DB'} strokeWidth="4" />
    </svg>
  );
}

export default function Logo({ light = false }) {
  return (
    <span className="flex items-center gap-3">
      <LogoMark light={light} />
      <span className="leading-none">
        <span className={`block font-display text-xl font-medium tracking-tight ${light ? 'text-paper' : 'text-ink'}`}>
          {SITE.shortName}
        </span>
        <span className={`block font-mono text-[9px] uppercase tracking-[0.3em] ${light ? 'text-stone/60' : 'text-ink-muted'}`}>
          Construction
        </span>
      </span>
    </span>
  );
}
