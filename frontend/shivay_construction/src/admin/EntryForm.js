import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ImagePlus, LoaderCircle, Trash2, X } from 'lucide-react';
import { SECTIONS } from '../config';
import { imageSrc } from '../lib/api';
import { EASE } from '../components/ui/Reveal';
import { useAuth } from './AuthContext';

const MAX_MB = 5;
const TYPES = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];

export default function EntryForm({ entry, defaultSection, onClose, onSaved }) {
  const { authApi } = useAuth();
  const isNew = !entry;
  const [form, setForm] = useState({
    section: entry?.section || defaultSection,
    title: entry?.title || '',
    subtitle: entry?.subtitle || '',
    description: entry?.description || '',
    sort_order: entry?.sort_order ?? 0,
  });
  const [file, setFile] = useState(null);
  const [imageUrl, setImageUrl] = useState(''); // optional pasted URL
  const [removeImage, setRemoveImage] = useState(false);
  const [preview, setPreview] = useState(imageSrc(entry?.image_url));
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  // Free the object URL when the preview changes
  useEffect(() => () => preview?.startsWith('blob:') && URL.revokeObjectURL(preview), [preview]);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  const hints = SECTIONS[form.section];

  function pickFile(f) {
    if (!f) return;
    if (!TYPES.includes(f.type)) return setError('Please choose a JPG, PNG, WEBP or GIF image.');
    if (f.size > MAX_MB * 1024 * 1024) return setError(`Image must be smaller than ${MAX_MB} MB.`);
    setError('');
    setFile(f);
    setImageUrl('');
    setRemoveImage(false);
    setPreview(URL.createObjectURL(f));
  }

  function clearImage() {
    setFile(null);
    setImageUrl('');
    setPreview(null);
    setRemoveImage(true);
    if (inputRef.current) inputRef.current.value = '';
  }

  async function onSubmit(e) {
    e.preventDefault();
    if (!form.title.trim()) return setError('Title is required.');
    if (!form.description.trim()) return setError('Description is required.');

    const body = new FormData();
    Object.entries(form).forEach(([k, v]) => body.append(k, v));
    if (file) body.append('image', file);
    else if (imageUrl.trim()) body.append('image_url', imageUrl.trim());
    else if (removeImage) body.append('remove_image', 'true');

    setBusy(true);
    setError('');
    try {
      const saved = await authApi(isNew ? '/entries' : `/entries/${entry.id}`, { method: isNew ? 'POST' : 'PUT', body });
      onSaved(saved, isNew);
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  return (
    <motion.div className="fixed inset-0 z-50 flex justify-end bg-ink/50 backdrop-blur-sm" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.form
        onSubmit={onSubmit}
        onClick={(e) => e.stopPropagation()}
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ duration: 0.5, ease: EASE }}
        className="flex h-full w-full max-w-xl flex-col bg-paper shadow-2xl"
        role="dialog"
        aria-modal="true"
        aria-label={isNew ? 'Add item' : 'Edit item'}
      >
        <div className="flex items-center justify-between border-b border-ink/10 px-6 py-5">
          <div>
            <p className="eyebrow">{isNew ? 'New item' : 'Editing'}</p>
            <h2 className="mt-1 text-2xl font-light">{isNew ? 'Add to the website' : entry.title}</h2>
          </div>
          <button type="button" onClick={onClose} aria-label="Close" className="grid h-10 w-10 place-items-center rounded-full border border-ink/10 hover:bg-ink hover:text-paper">
            <X size={18} />
          </button>
        </div>

        <div className="flex-1 space-y-5 overflow-y-auto px-6 py-6">
          <label className="block">
            <span className="label">Where should this appear? *</span>
            <select className="field" value={form.section} onChange={set('section')}>
              {Object.entries(SECTIONS).map(([key, s]) => (
                <option key={key} value={key}>
                  {s.label}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="label">Title *</span>
            <input className="field" value={form.title} onChange={set('title')} maxLength={200} placeholder={hints.title} required />
          </label>

          <label className="block">
            <span className="label">Subtitle</span>
            <input className="field" value={form.subtitle} onChange={set('subtitle')} maxLength={200} placeholder={hints.subtitle} />
          </label>

          <label className="block">
            <span className="label">Description *</span>
            <textarea className="field min-h-[140px] resize-y" value={form.description} onChange={set('description')} placeholder="A few sentences shown on the website" required />
          </label>

          {/* Image */}
          <div>
            <span className="label">Image</span>
            {preview ? (
              <div className="group relative overflow-hidden rounded-2xl">
                <img src={preview} alt="Preview" className="aspect-[16/10] w-full object-cover" />
                <div className="absolute inset-0 flex items-center justify-center gap-2 bg-ink/50 opacity-0 transition group-hover:opacity-100 [@media(hover:none)]:opacity-100">
                  <button type="button" onClick={() => inputRef.current?.click()} className="btn bg-paper !py-2 text-ink">
                    <ImagePlus size={15} /> Replace
                  </button>
                  <button type="button" onClick={clearImage} className="btn bg-clay !py-2 text-paper">
                    <Trash2 size={15} /> Remove
                  </button>
                </div>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => inputRef.current?.click()}
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragging(true);
                }}
                onDragLeave={() => setDragging(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setDragging(false);
                  pickFile(e.dataTransfer.files[0]);
                }}
                className={`flex aspect-[16/8] w-full flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed transition ${
                  dragging ? 'border-clay bg-clay/5' : 'border-ink/15 hover:border-ink/40'
                }`}
              >
                <span className="grid h-12 w-12 place-items-center rounded-full bg-stone text-clay">
                  <ImagePlus size={20} />
                </span>
                <span className="text-sm font-medium">Drop an image or click to upload</span>
                <span className="text-xs text-ink-muted">JPG, PNG, WEBP or GIF · up to {MAX_MB} MB</span>
              </button>
            )}
            <input ref={inputRef} type="file" accept={TYPES.join(',')} className="hidden" onChange={(e) => pickFile(e.target.files[0])} />
            {!file && (
              <input
                className="field mt-3"
                value={imageUrl}
                onChange={(e) => {
                  setImageUrl(e.target.value);
                  if (e.target.value.trim()) {
                    setPreview(e.target.value.trim());
                    setRemoveImage(false);
                  }
                }}
                placeholder="…or paste an image link (https://…)"
              />
            )}
          </div>

          <label className="block">
            <span className="label">Display order</span>
            <input className="field max-w-[8rem]" type="number" value={form.sort_order} onChange={set('sort_order')} />
            <span className="mt-1 block text-xs text-ink-muted">Lower numbers appear first.</span>
          </label>

          {error && <p className="rounded-xl bg-clay/10 px-4 py-3 text-sm text-clay-dark">{error}</p>}
        </div>

        <div className="flex gap-3 border-t border-ink/10 px-6 py-4">
          <button type="button" onClick={onClose} className="btn-ghost flex-1 sm:flex-none">
            Cancel
          </button>
          <button type="submit" disabled={busy} className="btn-primary flex-1">
            {busy && <LoaderCircle size={16} className="animate-spin" />}
            {isNew ? 'Publish' : 'Save changes'}
          </button>
        </div>
      </motion.form>
    </motion.div>
  );
}
