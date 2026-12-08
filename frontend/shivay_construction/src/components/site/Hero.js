import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { IMAGES } from '../../data/defaults';
import { SITE } from '../../config';
import { EASE } from '../ui/Reveal';

const START = 1.2; // wait for the preloader

const lines = [
  [{ t: 'We' }, { t: 'build' }, { t: 'homes' }],
  [{ t: 'that' }, { t: 'outlive', accent: true }],
  [{ t: 'their' }, { t: 'blueprints.' }],
];

export default function Hero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const imgY = useTransform(scrollYProgress, [0, 1], ['0%', '25%']);
  const imgScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.2]);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '40%']);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  let wordIndex = 0;

  return (
    <section ref={ref} id="top" className="grain relative flex min-h-[100svh] overflow-hidden bg-ink text-paper">
      {/* Background photo with parallax */}
      <motion.div className="absolute inset-0" style={{ y: imgY, scale: imgScale }}>
        <motion.img
          src={IMAGES.hero}
          alt=""
          className="h-full w-full object-cover"
          initial={{ opacity: 0, scale: 1.15 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 2, delay: START - 0.4, ease: EASE }}
        />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-ink/40" />
      <div className="bg-blueprint-dark absolute inset-0 opacity-60" />

      {/* Vertical coordinates rail */}
      <motion.div
        className="absolute right-6 top-1/2 hidden -translate-y-1/2 rotate-90 font-mono text-[10px] uppercase tracking-[0.35em] text-paper/40 xl:block"
        style={{ transformOrigin: 'right center' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: START + 1.2 }}
      >
        18.5204° N · 73.8567° E — Est. {SITE.founded}
      </motion.div>

      <motion.div style={{ y: textY, opacity: fade }} className="container-site relative z-10 flex flex-col justify-center pb-16 pt-32 sm:pb-24">
        <motion.p
          className="eyebrow mb-6 flex items-center gap-3 !text-clay-light"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: START, duration: 0.8, ease: EASE }}
        >
          <span className="h-px w-10 bg-clay-light" />
          Civil contractors · Architects · Builders
        </motion.p>

        <h1 className="max-w-4xl text-[2.9rem] font-light leading-[0.98] tracking-tight sm:text-7xl lg:text-[6.5rem]">
          {lines.map((line, li) => (
            <span key={li} className="block">
              {line.map((w) => {
                const i = wordIndex++;
                return (
                  <span key={w.t} className="inline-block overflow-hidden pb-[0.1em] align-bottom">
                    <motion.span
                      className={`inline-block ${w.accent ? 'font-normal italic text-clay-light' : ''}`}
                      initial={{ y: '115%', rotate: 4 }}
                      animate={{ y: 0, rotate: 0 }}
                      transition={{ delay: START + 0.15 + i * 0.07, duration: 1, ease: EASE }}
                    >
                      {w.t}&nbsp;
                    </motion.span>
                  </span>
                );
              })}
            </span>
          ))}
        </h1>

        <motion.div
          className="mt-10 flex max-w-xl flex-col gap-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: START + 0.9, duration: 0.9, ease: EASE }}
        >
          <p className="text-base leading-relaxed text-paper/75 sm:text-lg">
            Since {SITE.founded}, {SITE.name} has built homes, offices and warehouses across Maharashtra with fixed quotes,
            weekly site reports and a ten-year structural warranty.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <a href="#contact" className="btn-primary">
              Start your project <ArrowUpRight size={16} />
            </a>
            <a href="#projects" className="btn border border-paper/30 text-paper hover:border-paper hover:bg-paper hover:text-ink">
              See our work
            </a>
          </div>
        </motion.div>
      </motion.div>

      {/* Bottom strip */}
      <motion.div
        className="absolute inset-x-0 bottom-0 z-10 border-t border-paper/10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: START + 1.3 }}
      >
        <div className="container-site flex items-center justify-between py-5 text-xs text-paper/60">
          <a href="#about" className="group flex items-center gap-3 font-mono uppercase tracking-[0.2em]">
            <span className="grid h-9 w-9 place-items-center rounded-full border border-paper/25 transition group-hover:border-clay group-hover:bg-clay">
              <motion.span animate={{ y: [0, 4, 0] }} transition={{ repeat: Infinity, duration: 1.8 }}>
                <ArrowDown size={14} />
              </motion.span>
            </span>
            Scroll
          </a>
          <div className="hidden gap-10 font-mono uppercase tracking-[0.2em] sm:flex">
            <span>Residential</span>
            <span>Commercial</span>
            <span>Renovation</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
