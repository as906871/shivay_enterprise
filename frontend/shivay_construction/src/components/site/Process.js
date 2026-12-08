import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Compass, FileText, HardHat, KeyRound, Ruler } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import { Reveal } from '../ui/Reveal';

const STEPS = [
  { icon: Compass, title: 'Site visit & brief', time: 'Week 1', text: 'We walk the plot with you, check soil and access, and listen to how you want to live or work in the space.' },
  { icon: Ruler, title: 'Design & estimate', time: 'Weeks 2–4', text: 'Plans, 3D views and an itemised quote with material brands, so you approve exactly what you will get.' },
  { icon: FileText, title: 'Approvals & agreement', time: 'Weeks 4–8', text: 'We file for permissions and sign a contract with a payment schedule tied to finished stages, not dates.' },
  { icon: HardHat, title: 'Construction', time: 'Per schedule', text: 'An engineer on site daily, quality checks at every slab, and a photo report in your inbox every Saturday.' },
  { icon: KeyRound, title: 'Handover & care', time: 'Final week', text: 'Snag list cleared, documents handed over, and warranty support from the same team that built it.' },
];

export default function Process() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 70%', 'end 60%'] });
  const line = useSpring(scrollYProgress, { stiffness: 80, damping: 20 });

  return (
    <section id="process" className="bg-stone py-24 sm:py-32">
      <div className="container-site">
        <SectionHeading
          index="04"
          label="How we work"
          title="Five clear stages. No surprises in between."
          intro="Every project follows the same path, so you always know what happens next and what you will pay for it."
        />

        <div ref={ref} className="relative mx-auto max-w-4xl">
          {/* Track + animated progress line */}
          <div className="absolute bottom-0 left-6 top-0 w-px bg-ink/15 md:left-1/2" />
          <motion.div style={{ scaleY: line }} className="absolute bottom-0 left-6 top-0 w-px origin-top bg-clay md:left-1/2" />

          <ol className="space-y-12 md:space-y-20">
            {STEPS.map((s, i) => {
              const Icon = s.icon;
              const left = i % 2 === 0;
              return (
                <li key={s.title} className="relative grid md:grid-cols-2 md:gap-16">
                  <motion.span
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true, margin: '-100px' }}
                    transition={{ type: 'spring', stiffness: 260, damping: 18 }}
                    className="absolute left-6 top-1 z-10 grid h-12 w-12 -translate-x-1/2 place-items-center rounded-full border-4 border-stone bg-ink text-paper md:left-1/2"
                  >
                    <Icon size={18} />
                  </motion.span>
                  <Reveal x={left ? -40 : 40} y={0} className={`pl-20 md:pl-0 ${left ? 'md:pr-4 md:text-right' : 'md:col-start-2 md:pl-4'}`}>
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-clay">
                      Step 0{i + 1} · {s.time}
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-normal sm:text-3xl">{s.title}</h3>
                    <p className="mt-3 leading-relaxed text-ink-muted">{s.text}</p>
                  </Reveal>
                </li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
