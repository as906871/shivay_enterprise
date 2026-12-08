import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { LoaderCircle, Mail, Phone, RefreshCw, Search, Trash2 } from 'lucide-react';
import { useAuth } from './AuthContext';
import PageTitle from './PageTitle';

const STATUS = {
  new: { label: 'New', cls: 'bg-clay text-paper' },
  contacted: { label: 'Contacted', cls: 'bg-sand text-ink' },
  closed: { label: 'Closed', cls: 'bg-moss text-paper' },
};

const fmt = (d) =>
  new Date(d).toLocaleString('en-IN', { day: 'numeric', month: 'short', year: 'numeric', hour: 'numeric', minute: '2-digit' });

export default function Enquiries({ notify, onChange }) {
  const { authApi } = useAuth();
  const [rows, setRows] = useState(null);
  const [filter, setFilter] = useState('all');
  const [q, setQ] = useState('');

  const load = useCallback(() => {
    setRows(null);
    authApi('/queries')
      .then(setRows)
      .catch((err) => {
        setRows([]);
        notify(err.message, 'error');
      });
  }, [authApi, notify]);

  useEffect(load, [load]);

  const shown = useMemo(() => {
    const term = q.trim().toLowerCase();
    return (rows || []).filter(
      (r) =>
        (filter === 'all' || r.status === filter) &&
        (!term || [r.name, r.email, r.phone, r.message, r.service].some((v) => v?.toLowerCase().includes(term)))
    );
  }, [rows, filter, q]);

  const counts = useMemo(() => {
    const c = { all: rows?.length || 0, new: 0, contacted: 0, closed: 0 };
    rows?.forEach((r) => (c[r.status] = (c[r.status] || 0) + 1));
    return c;
  }, [rows]);

  async function setStatus(row, status) {
    try {
      const updated = await authApi(`/queries/${row.id}`, { method: 'PATCH', body: { status } });
      setRows((list) => list.map((r) => (r.id === row.id ? updated : r)));
      onChange();
    } catch (err) {
      notify(err.message, 'error');
    }
  }

  async function remove(row) {
    if (!window.confirm(`Delete the enquiry from ${row.name}?`)) return;
    try {
      await authApi(`/queries/${row.id}`, { method: 'DELETE' });
      setRows((list) => list.filter((r) => r.id !== row.id));
      onChange();
      notify('Enquiry deleted');
    } catch (err) {
      notify(err.message, 'error');
    }
  }

  return (
    <>
      <PageTitle
        title="Enquiries"
        text="Messages sent through the contact form on the website."
        action={
          <button type="button" onClick={load} className="btn-ghost !py-2.5">
            <RefreshCw size={15} /> Refresh
          </button>
        }
      />

      <div className="mb-6 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:px-0">
          {['all', 'new', 'contacted', 'closed'].map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setFilter(s)}
              className={`shrink-0 rounded-full border px-4 py-2 text-sm capitalize transition ${
                filter === s ? 'border-ink bg-ink text-paper' : 'border-ink/15 bg-paper hover:border-ink'
              }`}
            >
              {s} <span className="ml-1 opacity-60">{counts[s] || 0}</span>
            </button>
          ))}
        </div>
        <label className="relative block lg:w-72">
          <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-ink-muted" />
          <input className="field !pl-11" placeholder="Search name, email, message…" value={q} onChange={(e) => setQ(e.target.value)} />
        </label>
      </div>

      {!rows ? (
        <div className="grid place-items-center py-24">
          <LoaderCircle className="animate-spin text-clay" />
        </div>
      ) : shown.length === 0 ? (
        <div className="rounded-3xl border-2 border-dashed border-ink/15 bg-paper px-6 py-16 text-center text-ink-muted">
          {rows.length ? 'No enquiries match this filter.' : 'No enquiries yet. They will appear here as soon as someone fills in the form.'}
        </div>
      ) : (
        <div className="space-y-4">
          <AnimatePresence initial={false}>
            {shown.map((r) => (
              <motion.article
                key={r.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -40 }}
                className={`rounded-3xl bg-paper p-5 shadow-sm ring-1 sm:p-6 ${r.status === 'new' ? 'ring-clay/40' : 'ring-ink/5'}`}
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="font-display text-xl">{r.name}</h3>
                      <span className={`rounded-full px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider ${STATUS[r.status]?.cls}`}>
                        {STATUS[r.status]?.label || r.status}
                      </span>
                    </div>
                    <p className="mt-1 font-mono text-[11px] text-ink-muted">{fmt(r.created_at)}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <select
                      value={r.status}
                      onChange={(e) => setStatus(r, e.target.value)}
                      className="field !w-auto !rounded-full !py-2 text-xs"
                      aria-label="Change status"
                    >
                      {Object.entries(STATUS).map(([k, v]) => (
                        <option key={k} value={k}>
                          {v.label}
                        </option>
                      ))}
                    </select>
                    <button type="button" onClick={() => remove(r)} aria-label="Delete enquiry" className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-ink/10 text-clay-dark transition hover:bg-clay hover:text-paper">
                      <Trash2 size={15} />
                    </button>
                  </div>
                </div>

                <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-ink">{r.message}</p>

                <div className="mt-4 flex flex-wrap gap-2 text-xs">
                  {r.service && <span className="rounded-full bg-stone px-3 py-1.5">{r.service}</span>}
                  {r.budget && <span className="rounded-full bg-stone px-3 py-1.5">{r.budget}</span>}
                  <a href={`mailto:${r.email}`} className="flex items-center gap-1.5 rounded-full border border-ink/10 px-3 py-1.5 transition hover:bg-ink hover:text-paper">
                    <Mail size={13} /> {r.email}
                  </a>
                  {r.phone && (
                    <a href={`tel:${r.phone.replace(/\s/g, '')}`} className="flex items-center gap-1.5 rounded-full border border-ink/10 px-3 py-1.5 transition hover:bg-ink hover:text-paper">
                      <Phone size={13} /> {r.phone}
                    </a>
                  )}
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      )}
    </>
  );
}
