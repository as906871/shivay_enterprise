export default function SkeletonGrid({ count = 3, className = '', itemClass = 'aspect-[4/5]', dark = false }) {
  return (
    <div className={className} aria-busy="true" aria-label="Loading">
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className={`animate-pulse rounded-3xl ${dark ? 'bg-paper/10' : 'bg-stone-dark/60'} ${itemClass}`} />
      ))}
    </div>
  );
}
