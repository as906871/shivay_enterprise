import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Phone } from 'lucide-react';
import { IMAGES } from '../../data/defaults';
import { SITE } from '../../config';
import { Reveal, SplitWords } from '../ui/Reveal';

export default function CallToAction() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-15%', '15%']);

  return (
    <section ref={ref} className="px-3 sm:px-5">
      <div className="grain relative overflow-hidden rounded-[32px] bg-ink text-paper">
        <motion.img src={IMAGES.cta} alt="" loading="lazy" style={{ y }} className="absolute inset-0 h-[130%] w-full object-cover opacity-30" />
        <div className="absolute inset-0 bg-gradient-to-br from-ink via-ink/80 to-clay-dark/60" />
        <div className="container-site relative flex flex-col items-start gap-10 py-20 sm:py-28 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="max-w-3xl text-balance text-4xl font-light leading-[1.05] sm:text-6xl">
            <SplitWords text="Have a plot, a plan or just an idea?" />
          </h2>
          <Reveal delay={0.3} className="flex flex-wrap gap-3">
            <a href="#contact" className="btn-primary">
              Book a free site visit <ArrowUpRight size={16} />
            </a>
            <a href={SITE.phoneHref} className="btn border border-paper/30 text-paper hover:bg-paper hover:text-ink">
              <Phone size={16} /> {SITE.phone}
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
