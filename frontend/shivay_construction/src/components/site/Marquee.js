const WORDS = ['Foundations', 'RCC Frames', 'Brickwork', 'Waterproofing', 'Interiors', 'Turnkey Homes', 'Approvals', 'Renovation'];

export default function Marquee() {
  const row = [...WORDS, ...WORDS];
  return (
    <div className="overflow-hidden border-y border-ink/10 bg-stone py-5 sm:py-7" aria-hidden="true">
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {row.map((w, i) => (
          <span key={i} className="flex items-center gap-8 pr-8 font-display text-2xl font-light italic text-ink sm:gap-12 sm:pr-12 sm:text-4xl">
            {w}
            <svg viewBox="0 0 20 20" className="h-4 w-4 text-clay sm:h-5 sm:w-5" fill="currentColor">
              <path d="M10 0 L12 8 L20 10 L12 12 L10 20 L8 12 L0 10 L8 8 Z" />
            </svg>
          </span>
        ))}
      </div>
    </div>
  );
}
