import { Reveal, SplitWords } from './Reveal';

/** Numbered section label + large serif heading, with an optional intro paragraph on the right. */
export default function SectionHeading({ index, label, title, intro, dark = false, align = 'split' }) {
  return (
    <div
      className={`mb-12 grid gap-6 sm:mb-16 ${
        { split: 'lg:grid-cols-12 lg:items-end', center: 'mx-auto max-w-3xl text-center', left: '' }[align]
      }`}
    >
      <div className={align === 'split' ? 'lg:col-span-7' : ''}>
        <Reveal>
          <p className={`eyebrow mb-5 flex items-center gap-3 ${align === 'center' ? 'justify-center' : ''}`}>
            <span>{index}</span>
            <span className={`h-px w-10 ${dark ? 'bg-clay-light' : 'bg-clay'}`} />
            <span>{label}</span>
          </p>
        </Reveal>
        <h2
          className={`text-balance text-4xl font-light leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl ${
            dark ? 'text-paper' : 'text-ink'
          }`}
        >
          <SplitWords text={title} />
        </h2>
      </div>
      {intro && (
        <Reveal delay={0.15} className={align === 'split' ? 'lg:col-span-5 lg:pb-2' : ''}>
          <p className={`text-base leading-relaxed sm:text-lg ${dark ? 'text-stone/70' : 'text-ink-muted'}`}>{intro}</p>
        </Reveal>
      )}
    </div>
  );
}
