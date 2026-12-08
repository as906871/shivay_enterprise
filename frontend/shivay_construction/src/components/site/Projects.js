import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, MapPin, X } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import SmartImage from '../ui/SmartImage';
import SkeletonGrid from '../ui/Skeleton';
import { EASE } from '../ui/Reveal';
import { useEntries } from '../../hooks/useEntries';

// Subtitle format is "Category · Location"
const parse = (subtitle = '') => {
  const [category, location] = (subtitle || '').split(/\s*[·|•]\s*|\s+-\s+/);
  return { category: category || 'Other', location: location || '' };
};

// Bento rhythm on large screens: rows of [7,5], [4,4,4], [5,7] on a 12-col grid.
// Leftover items in the last row share the width evenly so no row has a gap.
const ROWS = [[7, 5], [4, 4, 4], [5, 7]];
const CLASS = { 4: 'lg:col-span-4', 5: 'lg:col-span-5', 6: 'lg:col-span-6', 7: 'lg:col-span-7', 12: 'lg:col-span-12' };
function bentoSpans(count) {
  const spans = [];
  for (let r = 0; spans.length < count; r++) {
    const row = ROWS[r % ROWS.length];
    const left = count - spans.length;
    if (left >= row.length) spans.push(...row);
    else spans.push(...Array(left).fill(12 / left));
  }
  return spans.map((s) => CLASS[s]);
}

export default function Projects() {
  const items = useEntries('projects');
  const [filter, setFilter] = useState('All');
  const [openIndex, setOpenIndex] = useState(null);

  const categories = useMemo(
    () => (items ? ['All', ...new Set(items.map((p) => parse(p.subtitle).category))] : ['All']),
    [items]
  );
  const shown = useMemo(
    () => (items || []).filter((p) => filter === 'All' || parse(p.subtitle).category === filter),
    [items, filter]
  );
  const spans = useMemo(() => bentoSpans(shown.length), [shown.length]);

  return (
    <section id="projects" className="bg-blueprint relative py-24 sm:py-32">
      <div className="container-site">
        <SectionHeading
          index="03"
          label="Selected work"
          title="Projects we still drive past on purpose."
          intro="A few of the homes, offices and renovations we have handed over recently. Tap any project for details."
        />

        {categories.length > 2 && (
          <div className="no-scrollbar -mx-5 mb-10 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:px-0">
            {categories.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setFilter(c)}
                className={`relative shrink-0 rounded-full border px-5 py-2.5 text-sm font-medium transition-colors ${
                  filter === c ? 'border-ink text-paper' : 'border-ink/15 text-ink hover:border-ink'
                }`}
              >
                {filter === c && (
                  <motion.span layoutId="proj-filter" className="absolute inset-0 -z-0 rounded-full bg-ink" transition={{ type: 'spring', stiffness: 400, damping: 34 }} />
                )}
                <span className="relative">{c}</span>
              </button>
            ))}
          </div>
        )}

        {!items ? (
          <SkeletonGrid count={4} className="grid gap-5 sm:grid-cols-2" itemClass="aspect-[4/3]" />
        ) : (
          <motion.div layout className="grid gap-5 sm:grid-cols-2 lg:grid-cols-12">
            <AnimatePresence mode="popLayout">
              {shown.map((p, i) => {
                const { category, location } = parse(p.subtitle);
                return (
                  <motion.button
                    layout
                    type="button"
                    key={p.id || p.title}
                    onClick={() => setOpenIndex(i)}
                    initial={{ opacity: 0, y: 40, scale: 0.97 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, margin: '-40px' }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.7, delay: (i % 2) * 0.1, ease: EASE }}
                    className={`group relative block overflow-hidden rounded-3xl text-left ${spans[i]}`}
                  >
                    <SmartImage
                      src={p.image_url}
                      alt={p.title}
                      className="aspect-[4/3] w-full lg:aspect-auto lg:h-[26rem]"
                      imgClassName="transition-transform duration-[1.4s] ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent opacity-90 transition-opacity duration-500 group-hover:opacity-100" />
                    <span className="absolute left-5 top-5 rounded-full bg-paper/90 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.15em] text-ink backdrop-blur">
                      {category}
                    </span>
                    <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-paper sm:p-7">
                      <div>
                        <h3 className="font-display text-2xl font-normal sm:text-3xl">{p.title}</h3>
                        {location && (
                          <p className="mt-1 flex items-center gap-1.5 text-sm text-paper/70">
                            <MapPin size={14} /> {location}
                          </p>
                        )}
                      </div>
                      <span className="grid h-12 w-12 shrink-0 translate-y-3 place-items-center rounded-full bg-clay opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                        <ArrowUpRight size={20} />
                      </span>
                    </div>
                  </motion.button>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}
      </div>

      <ProjectModal items={shown} index={openIndex} setIndex={setOpenIndex} />
    </section>
  );
}

function ProjectModal({ items, index, setIndex }) {
  const open = index !== null && items[index];
  const p = open ? items[index] : null;

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') setIndex(null);
      if (e.key === 'ArrowRight') setIndex((i) => (i + 1) % items.length);
      if (e.key === 'ArrowLeft') setIndex((i) => (i - 1 + items.length) % items.length);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [open, items.length, setIndex]);

  return (
    <AnimatePresence>
      {p && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-end justify-center bg-ink/80 p-0 backdrop-blur-md sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIndex(null)}
          role="dialog"
          aria-modal="true"
          aria-label={p.title}
        >
          <motion.div
            className="relative max-h-[92svh] w-full max-w-5xl overflow-y-auto rounded-t-3xl bg-paper sm:rounded-3xl"
            initial={{ y: 80, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 80, opacity: 0 }}
            transition={{ duration: 0.5, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="grid md:grid-cols-5">
              <AnimatePresence mode="wait">
                <motion.div
                  key={index}
                  className="md:col-span-3"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <SmartImage src={p.image_url} alt={p.title} eager className="aspect-[4/3] h-full w-full md:aspect-auto md:min-h-[28rem]" />
                </motion.div>
              </AnimatePresence>
              <div className="flex flex-col p-6 sm:p-8 md:col-span-2">
                <p className="eyebrow">{p.subtitle}</p>
                <h3 className="mt-3 font-display text-3xl font-light sm:text-4xl">{p.title}</h3>
                <p className="mt-5 whitespace-pre-line leading-relaxed text-ink-muted">{p.description}</p>
                <a href="#contact" onClick={() => setIndex(null)} className="btn-primary mt-8 self-start">
                  Build something similar <ArrowUpRight size={16} />
                </a>
                {items.length > 1 && (
                  <div className="mt-auto flex items-center justify-between border-t border-ink/10 pt-6 font-mono text-xs text-ink-muted">
                    <span>
                      {String(index + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
                    </span>
                    <div className="flex gap-2">
                      <button type="button" aria-label="Previous project" onClick={() => setIndex((i) => (i - 1 + items.length) % items.length)} className="grid h-10 w-10 place-items-center rounded-full border border-ink/15 transition hover:bg-ink hover:text-paper">
                        <ArrowLeft size={16} />
                      </button>
                      <button type="button" aria-label="Next project" onClick={() => setIndex((i) => (i + 1) % items.length)} className="grid h-10 w-10 place-items-center rounded-full border border-ink/15 transition hover:bg-ink hover:text-paper">
                        <ArrowRight size={16} />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIndex(null)}
              aria-label="Close"
              className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-paper/90 text-ink shadow-lg backdrop-blur transition hover:bg-clay hover:text-paper"
            >
              <X size={18} />
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
