import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import SmartImage from '../ui/SmartImage';
import SkeletonGrid from '../ui/Skeleton';
import { EASE } from '../ui/Reveal';
import { useEntries } from '../../hooks/useEntries';

export default function Services() {
  const items = useEntries('services');

  return (
    <section id="services" className="grain relative overflow-hidden bg-ink py-24 text-paper sm:py-32">
      <div className="bg-blueprint-dark absolute inset-0" />
      <div className="container-site relative">
        <SectionHeading
          dark
          index="02"
          label="What we do"
          title="Everything between the soil test and the house-warming."
          intro="Pick a single service or hand us the whole project. Either way you deal with one accountable team."
        />

        {!items ? (
          <SkeletonGrid dark count={6} className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" itemClass="h-80" />
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((s, i) => (
              <motion.article
                key={s.id || s.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.8, delay: (i % 3) * 0.12, ease: EASE }}
                className="group relative flex min-h-[22rem] flex-col justify-end overflow-hidden rounded-3xl border border-paper/10 bg-ink-soft p-6 sm:p-7"
              >
                <SmartImage
                  src={s.image_url}
                  alt={s.title}
                  className="!absolute inset-0 !bg-ink-soft opacity-60 transition-all duration-700 group-hover:opacity-90"
                  imgClassName="transition-transform duration-[1.2s] ease-out group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/70 to-ink/10" />

                <span className="absolute left-6 top-6 font-mono text-xs text-paper/50 sm:left-7 sm:top-7">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="absolute right-6 top-6 grid h-11 w-11 place-items-center rounded-full border border-paper/20 text-paper transition-all duration-500 group-hover:rotate-45 group-hover:border-clay group-hover:bg-clay sm:right-7 sm:top-7">
                  <ArrowUpRight size={18} />
                </span>

                <div className="relative">
                  {s.subtitle && <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.18em] text-clay-light">{s.subtitle}</p>}
                  <h3 className="font-display text-2xl font-normal sm:text-[1.7rem]">{s.title}</h3>
                  <p className="mt-3 max-h-0 overflow-hidden text-sm leading-relaxed text-paper/70 opacity-0 transition-all duration-700 group-hover:max-h-40 group-hover:opacity-100 [@media(hover:none)]:max-h-40 [@media(hover:none)]:opacity-100">
                    {s.description}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
