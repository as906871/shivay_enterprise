import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, Star } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import SmartImage from '../ui/SmartImage';
import SkeletonGrid from '../ui/Skeleton';
import { EASE } from '../ui/Reveal';
import { useEntries } from '../../hooks/useEntries';

export default function Testimonials() {
  const items = useEntries('testimonials');
  const [[index, dir], setState] = useState([0, 1]);
  const [paused, setPaused] = useState(false);
  const count = items?.length || 0;

  const go = (d) => setState(([i]) => [(i + d + count) % count, d]);

  useEffect(() => {
    if (count < 2 || paused) return;
    const t = setInterval(() => setState(([i]) => [(i + 1) % count, 1]), 7000);
    return () => clearInterval(t);
  }, [count, paused]);

  const t = items?.[index % (count || 1)];

  return (
    <section id="testimonials" className="relative overflow-hidden bg-moss py-24 text-paper sm:py-32">
      <svg className="pointer-events-none absolute -right-20 -top-10 h-[28rem] w-[28rem] text-paper/[0.04]" viewBox="0 0 100 100" fill="currentColor" aria-hidden="true">
        <path d="M10 60 Q10 20 45 15 L47 25 Q28 30 27 48 L45 48 L45 85 L10 85 Z M55 60 Q55 20 90 15 L92 25 Q73 30 72 48 L90 48 L90 85 L55 85 Z" />
      </svg>
      <div className="container-site relative">
        <SectionHeading dark index="05" label="Client words" title="What people say once the dust settles." />

        {!items ? (
          <SkeletonGrid dark count={1} itemClass="h-72" />
        ) : (
          <div
            className="grid items-center gap-10 lg:grid-cols-12"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <div className="relative min-h-[20rem] sm:min-h-[16rem] lg:col-span-9">
              <AnimatePresence mode="wait" custom={dir}>
                <motion.figure
                  key={index}
                  custom={dir}
                  initial={{ opacity: 0, x: dir * 60 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: dir * -60 }}
                  transition={{ duration: 0.6, ease: EASE }}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.2}
                  onDragEnd={(e, info) => {
                    if (info.offset.x < -60) go(1);
                    else if (info.offset.x > 60) go(-1);
                  }}
                  className="cursor-grab active:cursor-grabbing"
                >
                  <div className="mb-6 flex gap-1 text-sand">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} size={16} fill="currentColor" />
                    ))}
                  </div>
                  <blockquote className="font-display text-2xl font-light leading-snug sm:text-3xl lg:text-4xl">
                    “{t.description}”
                  </blockquote>
                  <figcaption className="mt-8 flex items-center gap-4">
                    <SmartImage src={t.image_url} alt={t.title} className="h-14 w-14 shrink-0 rounded-full !bg-paper/10" />
                    <div>
                      <p className="font-semibold">{t.title}</p>
                      {t.subtitle && <p className="text-sm text-paper/60">{t.subtitle}</p>}
                    </div>
                  </figcaption>
                </motion.figure>
              </AnimatePresence>
            </div>

            {count > 1 && (
              <div className="flex items-center gap-6 lg:col-span-3 lg:flex-col lg:items-end">
                <div className="flex gap-3">
                  <button type="button" onClick={() => go(-1)} aria-label="Previous testimonial" className="grid h-14 w-14 place-items-center rounded-full border border-paper/25 transition hover:border-paper hover:bg-paper hover:text-ink">
                    <ArrowLeft size={20} />
                  </button>
                  <button type="button" onClick={() => go(1)} aria-label="Next testimonial" className="grid h-14 w-14 place-items-center rounded-full bg-clay transition hover:bg-clay-dark">
                    <ArrowRight size={20} />
                  </button>
                </div>
                <div className="flex gap-2">
                  {items.map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      aria-label={`Show testimonial ${i + 1}`}
                      onClick={() => setState([i, i > index ? 1 : -1])}
                      className={`h-1.5 rounded-full transition-all duration-500 ${i === index ? 'w-10 bg-sand' : 'w-4 bg-paper/25'}`}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
