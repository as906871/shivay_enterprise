import { useCallback, useEffect, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { CircleCheck, ExternalLink, Inbox, KeyRound, LayoutGrid, LoaderCircle, LogOut, TriangleAlert } from 'lucide-react';
import Logo from '../components/ui/Logo';
import { useAuth } from './AuthContext';
import ContentManager from './ContentManager';
import Enquiries from './Enquiries';
import Account from './Account';

const TABS = [
  { id: 'content', label: 'Content', icon: LayoutGrid },
  { id: 'enquiries', label: 'Enquiries', icon: Inbox },
  { id: 'account', label: 'Account', icon: KeyRound },
];

export default function Dashboard() {
  const { admin, checking, logout, authApi } = useAuth();
  const [tab, setTab] = useState('content');
  const [toast, setToast] = useState(null);
  const [newCount, setNewCount] = useState(0);

  const notify = useCallback((message, type = 'success') => {
    setToast({ message, type, id: Date.now() });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(null), 3500);
    return () => clearTimeout(t);
  }, [toast]);

  const refreshCount = useCallback(() => {
    authApi('/queries')
      .then((rows) => setNewCount(rows.filter((r) => r.status === 'new').length))
      .catch(() => {});
  }, [authApi]);

  useEffect(() => {
    if (admin) refreshCount();
  }, [admin, refreshCount]);

  if (checking) {
    return (
      <div className="grid min-h-screen place-items-center">
        <LoaderCircle className="animate-spin text-clay" />
      </div>
    );
  }
  if (!admin) return <Navigate to="/admin/login" replace />;

  return (
    <div className="min-h-screen bg-stone/60 lg:flex">
      {/* Sidebar (desktop) */}
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col bg-ink p-6 text-paper lg:flex">
        <Logo light />
        <nav className="mt-12 space-y-1">
          {TABS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`relative flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                tab === id ? 'text-paper' : 'text-paper/55 hover:text-paper'
              }`}
            >
              {tab === id && <motion.span layoutId="admin-tab" className="absolute inset-0 rounded-xl bg-paper/10" />}
              <Icon size={18} className="relative" />
              <span className="relative">{label}</span>
              {id === 'enquiries' && newCount > 0 && (
                <span className="relative ml-auto rounded-full bg-clay px-2 py-0.5 text-[11px]">{newCount}</span>
              )}
            </button>
          ))}
        </nav>
        <div className="mt-auto space-y-1 border-t border-paper/10 pt-6 text-sm">
          <p className="truncate px-4 pb-3 text-xs text-paper/40">{admin.email}</p>
          <Link to="/" className="flex items-center gap-3 rounded-xl px-4 py-3 text-paper/70 transition hover:bg-paper/5 hover:text-paper">
            <ExternalLink size={18} /> View website
          </Link>
          <button type="button" onClick={logout} className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-paper/70 transition hover:bg-paper/5 hover:text-paper">
            <LogOut size={18} /> Log out
          </button>
        </div>
      </aside>

      {/* Top bar (mobile/tablet) */}
      <header className="sticky top-0 z-30 bg-ink text-paper lg:hidden">
        <div className="flex items-center justify-between px-5 py-4">
          <Logo light />
          <div className="flex items-center gap-1">
            <Link to="/" aria-label="View website" className="grid h-10 w-10 place-items-center rounded-full hover:bg-paper/10">
              <ExternalLink size={18} />
            </Link>
            <button type="button" onClick={logout} aria-label="Log out" className="grid h-10 w-10 place-items-center rounded-full hover:bg-paper/10">
              <LogOut size={18} />
            </button>
          </div>
        </div>
        <nav className="no-scrollbar flex gap-1 overflow-x-auto px-3 pb-3">
          {TABS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`flex shrink-0 items-center gap-2 rounded-full px-4 py-2 text-sm transition ${tab === id ? 'bg-paper text-ink' : 'text-paper/70'}`}
            >
              <Icon size={16} /> {label}
              {id === 'enquiries' && newCount > 0 && <span className="rounded-full bg-clay px-1.5 text-[11px] text-paper">{newCount}</span>}
            </button>
          ))}
        </nav>
      </header>

      <main className="min-w-0 flex-1 px-4 py-8 sm:px-8 lg:px-12 lg:py-12">
        <AnimatePresence mode="wait">
          <motion.div key={tab} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.3 }}>
            {tab === 'content' && <ContentManager notify={notify} />}
            {tab === 'enquiries' && <Enquiries notify={notify} onChange={refreshCount} />}
            {tab === 'account' && <Account notify={notify} />}
          </motion.div>
        </AnimatePresence>
      </main>

      <AnimatePresence>
        {toast && (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            role="status"
            className={`fixed bottom-6 left-1/2 z-[80] flex -translate-x-1/2 items-center gap-3 rounded-full px-5 py-3 text-sm text-paper shadow-2xl ${
              toast.type === 'error' ? 'bg-clay-dark' : 'bg-ink'
            }`}
          >
            {toast.type === 'error' ? <TriangleAlert size={16} /> : <CircleCheck size={16} className="text-sand" />}
            {toast.message}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
