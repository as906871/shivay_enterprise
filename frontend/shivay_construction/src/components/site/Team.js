import { motion } from 'framer-motion';
import SectionHeading from '../ui/SectionHeading';
import SmartImage from '../ui/SmartImage';
import SkeletonGrid from '../ui/Skeleton';
import { EASE } from '../ui/Reveal';
import { useEntries } from '../../hooks/useEntries';

export default function Team() {
  const items = useEntries('team');

  return (
    <section id="team" className="py-24 sm:py-32">
      <div className="container-site">
        <SectionHeading
          index="06"
          label="The people"
          title="The faces you will see on site."
          intro="No sub-letting to strangers. The engineers and architects you meet at the first visit stay with your project until handover."
        />
        {!items ? (
          <SkeletonGrid count={3} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3" />
        ) : (
          <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((m, i) => (
              <motion.article
                key={m.id || m.title}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.8, delay: (i % 3) * 0.12, ease: EASE }}
                className="group"
              >
                <div className="relative overflow-hidden rounded-3xl">
                  <SmartImage
                    src={m.image_url}
                    alt={m.title}
                    className="aspect-[4/5]"
                    imgClassName="grayscale transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
                  />
                  <div className="absolute inset-x-4 bottom-4 translate-y-4 rounded-2xl bg-paper/90 p-4 text-sm leading-relaxed text-ink-muted opacity-0 backdrop-blur transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                    {m.description}
                  </div>
                </div>
                <div className="mt-5 flex items-baseline justify-between gap-4">
                  <h3 className="font-display text-2xl font-normal">{m.title}</h3>
                  <span className="font-mono text-xs text-ink-muted">0{i + 1}</span>
                </div>
                {m.subtitle && <p className="mt-1 font-mono text-[11px] uppercase tracking-[0.18em] text-clay">{m.subtitle}</p>}
              </motion.article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
