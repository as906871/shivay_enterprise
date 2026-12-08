import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, LoaderCircle, Lock } from 'lucide-react';
import Logo from '../components/ui/Logo';
import { IMAGES } from '../data/defaults';
import { EASE } from '../components/ui/Reveal';
import { useAuth } from './AuthContext';

export default function Login() {
  const { admin, login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  if (admin) return <Navigate to="/admin" replace />;

  async function onSubmit(e) {
    e.preventDefault();
    setBusy(true);
    setError('');
    try {
      await login(email, password);
      navigate('/admin', { replace: true });
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="grid min-h-[100svh] lg:grid-cols-2">
      <div className="relative hidden overflow-hidden bg-ink lg:block">
        <motion.img
          src={IMAGES.hero}
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-50"
          initial={{ scale: 1.15 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.4, ease: EASE }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/40 to-transparent" />
        <div className="absolute bottom-12 left-12 right-12 text-paper">
          <p className="eyebrow !text-clay-light">Admin console</p>
          <p className="mt-4 max-w-md font-display text-4xl font-light leading-tight">Keep the website as current as the work on site.</p>
        </div>
      </div>

      <div className="bg-blueprint flex flex-col px-6 py-8 sm:px-12">
        <div className="flex items-center justify-between">
          <Logo />
          <Link to="/" className="flex items-center gap-2 text-sm text-ink-muted hover:text-ink">
            <ArrowLeft size={16} /> Website
          </Link>
        </div>

        <motion.form
          onSubmit={onSubmit}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE }}
          className="m-auto w-full max-w-sm py-12"
        >
          <span className="grid h-12 w-12 place-items-center rounded-2xl bg-ink text-paper">
            <Lock size={20} />
          </span>
          <h1 className="mt-6 text-4xl font-light">Welcome back</h1>
          <p className="mt-2 text-sm text-ink-muted">Sign in to manage projects, services and enquiries.</p>

          <label className="mt-8 block">
            <span className="label">Email</span>
            <input className="field" type="email" autoComplete="username" required value={email} onChange={(e) => setEmail(e.target.value)} />
          </label>
          <label className="mt-4 block">
            <span className="label">Password</span>
            <input className="field" type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} />
          </label>

          {error && <p className="mt-4 rounded-xl bg-clay/10 px-4 py-3 text-sm text-clay-dark">{error}</p>}

          <button type="submit" disabled={busy} className="btn-dark mt-6 w-full">
            {busy && <LoaderCircle size={16} className="animate-spin" />} Sign in
          </button>
        </motion.form>
      </div>
    </div>
  );
}
