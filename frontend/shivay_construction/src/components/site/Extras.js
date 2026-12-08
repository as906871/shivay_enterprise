import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
import { LogoMark } from '../ui/Logo';
import { WhatsappIcon } from '../ui/SocialIcons';
import { SITE } from '../../config';
import { EASE } from '../ui/Reveal';

/** Intro curtain: logo draws in, then the panel slides up. */
export function Preloader() {
  const [done, setDone] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setDone(true), 1100);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ink"
          exit={{ y: '-100%' }}
          transition={{ duration: 0.9, ease: EASE }}
        >
          <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, ease: EASE }} className="flex flex-col items-center gap-5">
            <LogoMark className="h-16 w-16" light />
            <div className="h-px w-40 overflow-hidden bg-paper/15">
              <motion.div className="h-full bg-clay" initial={{ x: '-100%' }} animate={{ x: 0 }} transition={{ duration: 1, ease: 'easeInOut' }} />
            </div>
            <p className="font-mono text-[10px] uppercase tracking-[0.4em] text-paper/50">{SITE.name}</p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return <motion.div style={{ scaleX }} className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-clay" />;
}

export function FloatingActions() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 700);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3 sm:bottom-8 sm:right-8">
      <AnimatePresence>
        {show && (
          <motion.button
            type="button"
            aria-label="Back to top"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            initial={{ opacity: 0, y: 20, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.8 }}
            className="grid h-12 w-12 place-items-center rounded-full bg-paper text-ink shadow-lg ring-1 ring-ink/10 transition hover:bg-ink hover:text-paper"
          >
            <ArrowUp size={18} />
          </motion.button>
        )}
      </AnimatePresence>
      <motion.a
        href={SITE.whatsapp}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat on WhatsApp"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: 2.4, type: 'spring', stiffness: 260, damping: 18 }}
        whileHover={{ scale: 1.08 }}
        className="relative grid h-14 w-14 place-items-center rounded-full bg-moss text-paper shadow-xl"
      >
        <span className="absolute inset-0 animate-ping rounded-full bg-moss opacity-30" />
        <WhatsappIcon size={26} />
      </motion.a>
    </div>
  );
}
