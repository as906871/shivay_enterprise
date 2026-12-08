import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';
import { EASE } from '../components/ui/Reveal';

export default function NotFound() {
  return (
    <div className="bg-blueprint flex min-h-[100svh] flex-col items-center justify-center px-6 text-center">
      <motion.p
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: EASE }}
        className="font-display text-[9rem] font-light leading-none text-clay sm:text-[12rem]"
      >
        404
      </motion.p>
      <h1 className="mt-4 text-3xl font-light">This plot is still empty.</h1>
      <p className="mt-3 max-w-sm text-ink-muted">The page you are looking for does not exist or has moved.</p>
      <Link to="/" className="btn-dark mt-8">
        <ArrowLeft size={16} /> Back to the homepage
      </Link>
    </div>
  );
}
