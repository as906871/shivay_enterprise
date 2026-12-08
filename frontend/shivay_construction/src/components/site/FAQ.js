import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import { EASE, Reveal } from '../ui/Reveal';
import { FAQS } from '../../data/defaults';
import { SITE } from '../../config';

export default function FAQ() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="border-t border-ink/10 py-24 sm:py-32">
      <div className="container-site grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <SectionHeading index="07" label="Good questions" title="Things clients ask us first." align="left" />
          <Reveal delay={0.2} className="-mt-6 text-ink-muted">
            Still unsure about something?{' '}
            <a href={SITE.phoneHref} className="font-semibold text-ink underline decoration-clay decoration-2 underline-offset-4">
              Call us
            </a>{' '}
            and speak to an engineer, not a call centre.
          </Reveal>
        </div>

        <div className="lg:col-span-7">
          {FAQS.map((f, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={f.q} delay={i * 0.06} className="border-b border-ink/10">
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? -1 : i)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left"
                >
                  <span className="font-display text-xl font-normal sm:text-2xl">{f.q}</span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.4, ease: EASE }}
                    className={`grid h-10 w-10 shrink-0 place-items-center rounded-full border transition-colors ${
                      isOpen ? 'border-clay bg-clay text-paper' : 'border-ink/15'
                    }`}
                  >
                    <Plus size={18} />
                  </motion.span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: EASE }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-2xl pb-6 leading-relaxed text-ink-muted">{f.a}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
