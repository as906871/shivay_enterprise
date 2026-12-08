import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { LoaderCircle, Pencil, Plus, Trash2 } from 'lucide-react';
import SmartImage from '../components/ui/SmartImage';
import { SECTIONS } from '../config';
import { api } from '../lib/api';
import { invalidateEntries } from '../hooks/useEntries';
import { useAuth } from './AuthContext';
import EntryForm from './EntryForm';
import PageTitle from './PageTitle';

export default function ContentManager({ notify }) {
  const { authApi } = useAuth();
  const [section, setSection] = useState('projects');
  const [entries, setEntries] = useState(null);
  const [editing, setEditing] = useState(null); // null | 'new' | entry
  const [deleting, setDeleting] = useState(null);

  const load = useCallback(() => {
    setEntries(null);
    api(`/entries?section=${section}`)
      .then(setEntries)
      .catch((err) => {
        setEntries([]);
        notify(err.message, 'error');
      });
  }, [section, notify]);

  useEffect(load, [load]);

  async function remove(entry) {
    setDeleting(entry.id);
    try {
      await authApi(`/entries/${entry.id}`, { method: 'DELETE' });
      setEntries((list) => list.filter((e) => e.id !== entry.id));
      invalidateEntries();
      notify('Entry deleted');
    } catch (err) {
      notify(err.message, 'error');
    } finally {
      setDeleting(null);
    }
  }

  function onSaved(saved, isNew) {
    invalidateEntries();
    setEditing(null);
    notify(isNew ? 'Published to the website' : 'Changes saved');
    if (saved.section !== section) setSection(saved.section);
    else load();
  }

  return (
    <>
      <PageTitle
        title="Website content"
        text="Choose a section, then add or edit the items shown there. Each item has a title, a description and an image."
        action={
          <button type="button" className="btn-primary" onClick={() => setEditing('new')}>
            <Plus size={16} /> Add to {SECTIONS[section].label}
          </button>
        }
      />

      {/* Section picker */}
      <div className="no-scrollbar -mx-4 mb-8 flex gap-2 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0">
        {Object.entries(SECTIONS).map(([key, s]) => (
          <button
            key={key}
            type="button"
            onClick={() => setSection(key)}
            className={`relative shrink-0 rounded-full border px-5 py-2.5 text-sm font-medium transition-colors ${
              section === key ? 'border-ink text-paper' : 'border-ink/15 bg-paper text-ink hover:border-ink'
            }`}
          >
            {section === key && <motion.span layoutId="section-pill" className="absolute inset-0 rounded-full bg-ink" />}
            <span className="relative">{s.label}</span>
          </button>
        ))}
      </div>

      {!entries ? (
        <div className="grid place-items-center py-24">
          <LoaderCircle className="animate-spin text-clay" />
        </div>
      ) : entries.length === 0 ? (
        <div className="rounded-3xl border-2 border-dashed border-ink/15 bg-paper px-6 py-16 text-center">
          <p className="font-display text-2xl font-light">No {SECTIONS[section].label.toLowerCase()} published yet</p>
          <p className="mx-auto mt-2 max-w-md text-sm text-ink-muted">
            The website is showing sample content for this section. It will be replaced as soon as you add your first item.
          </p>
          <button type="button" className="btn-dark mt-6" onClick={() => setEditing('new')}>
            <Plus size={16} /> Add the first one
          </button>
        </div>
      ) : (
        <motion.div layout className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          <AnimatePresence>
            {entries.map((e) => (
              <motion.article
                layout
                key={e.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="flex flex-col overflow-hidden rounded-3xl bg-paper shadow-sm ring-1 ring-ink/5"
              >
                <SmartImage src={e.image_url} alt={e.title} className="aspect-[16/10]" />
                <div className="flex flex-1 flex-col p-5">
                  {e.subtitle && <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-clay">{e.subtitle}</p>}
                  <h3 className="mt-1 font-display text-xl">{e.title}</h3>
                  <p className="mt-2 line-clamp-3 text-sm text-ink-muted">{e.description}</p>
                  <div className="mt-auto flex items-center justify-between pt-5">
                    <span className="font-mono text-[10px] text-ink-muted">Order {e.sort_order}</span>
                    <div className="flex gap-2">
                      <button type="button" onClick={() => setEditing(e)} aria-label={`Edit ${e.title}`} className="grid h-9 w-9 place-items-center rounded-full border border-ink/10 transition hover:bg-ink hover:text-paper">
                        <Pencil size={15} />
                      </button>
                      <button
                        type="button"
                        onClick={() => window.confirm(`Delete "${e.title}"? This cannot be undone.`) && remove(e)}
                        disabled={deleting === e.id}
                        aria-label={`Delete ${e.title}`}
                        className="grid h-9 w-9 place-items-center rounded-full border border-ink/10 text-clay-dark transition hover:bg-clay hover:text-paper"
                      >
                        {deleting === e.id ? <LoaderCircle size={15} className="animate-spin" /> : <Trash2 size={15} />}
                      </button>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      )}

      <AnimatePresence>
        {editing && (
          <EntryForm
            key={editing === 'new' ? 'new' : editing.id}
            entry={editing === 'new' ? null : editing}
            defaultSection={section}
            onClose={() => setEditing(null)}
            onSaved={onSaved}
          />
        )}
      </AnimatePresence>
    </>
  );
}
