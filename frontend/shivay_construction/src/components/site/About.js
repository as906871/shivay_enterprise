import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Check } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import SmartImage from '../ui/SmartImage';
import Counter from '../ui/Counter';
import { ImageReveal, Reveal } from '../ui/Reveal';
import { IMAGES } from '../../data/defaults';
import { SITE } from '../../config';

const STATS = [
  { to: new Date().getFullYear() - SITE.founded, suffix: '+', label: 'Years on site' },
  { to: 340, suffix: '+', label: 'Projects handed over' },
  { to: 12, suffix: ' L', label: 'Sq ft constructed' },
  { to: 98, suffix: '%', label: 'Delivered on schedule' },
];

const POINTS = [
  'Fixed, itemised quotes with brands named',
  'Qualified engineer on site every working day',
  'Weekly photo reports and a shared schedule',
  '10-year written structural warranty',
];

export default function About() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const smallY = useTransform(scrollYProgress, [0, 1], ['30%', '-30%']);

  return (
    <section id="about" ref={ref} className="relative overflow-hidden py-24 sm:py-32">
      <div className="container-site">
        <SectionHeading
          index="01"
          label="Who we are"
          title="A family firm that answers the phone after handover."
          intro={`${SITE.name} began with one site engineer and a borrowed mixer. Today we are a team of 60+ engineers, architects and craftsmen, and we still run every project the way we ran the first.`}
        />

        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Image stack */}
          <div className="relative lg:col-span-6">
            <ImageReveal className="aspect-[4/5] overflow-hidden rounded-[28px] sm:aspect-[5/4] lg:aspect-[4/5]">
              <SmartImage src={IMAGES.about} alt="Site engineer reviewing work on a construction site" className="h-full w-full" />
            </ImageReveal>
            <motion.div
              style={{ y: smallY }}
              className="absolute -bottom-8 right-4 w-[42%] overflow-hidden rounded-2xl border-[6px] border-paper shadow-2xl sm:-right-6"
            >
              <SmartImage src={IMAGES.aboutSmall} alt="Engineer at work" className="aspect-square" />
            </motion.div>
            <Reveal delay={0.4} className="absolute left-4 top-4 rounded-2xl bg-paper/90 px-4 py-3 backdrop-blur sm:left-6 sm:top-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink-muted">Since</p>
              <p className="font-display text-3xl">{SITE.founded}</p>
            </Reveal>
          </div>

          {/* Copy + stats */}
          <div className="flex flex-col justify-center lg:col-span-6">
            <Reveal>
              <p className="font-display text-2xl font-light leading-snug sm:text-3xl">
                We think a good builder is measured by the{' '}
                <em className="text-clay">calls they never get</em>: no leaks in the first monsoon, no cracks after the first
                summer.
              </p>
            </Reveal>
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {POINTS.map((p, i) => (
                <Reveal key={p} delay={0.1 + i * 0.08} as="li" className="flex items-start gap-3 text-sm text-ink-muted">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-moss text-paper">
                    <Check size={12} strokeWidth={3} />
                  </span>
                  {p}
                </Reveal>
              ))}
            </ul>

            <div className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-ink/10 bg-ink/10">
              {STATS.map((s, i) => (
                <Reveal key={s.label} delay={i * 0.1} className="bg-paper p-5 sm:p-7">
                  <p className="font-display text-4xl font-light text-ink sm:text-5xl">
                    <Counter to={s.to} suffix={s.suffix} />
                  </p>
                  <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-ink-muted sm:text-[11px]">{s.label}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
