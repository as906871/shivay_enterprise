import { useState } from 'react';
import { LoaderCircle } from 'lucide-react';
import { useAuth } from './AuthContext';
import PageTitle from './PageTitle';

export default function Account({ notify }) {
  const { admin, authApi } = useAuth();
  const [form, setForm] = useState({ currentPassword: '', newPassword: '', confirm: '' });
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  async function onSubmit(e) {
    e.preventDefault();
    if (form.newPassword.length < 8) return setError('New password must be at least 8 characters.');
    if (form.newPassword !== form.confirm) return setError('The new passwords do not match.');
    setBusy(true);
    setError('');
    try {
      await authApi('/auth/password', { method: 'PUT', body: form });
      setForm({ currentPassword: '', newPassword: '', confirm: '' });
      notify('Password updated');
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <PageTitle title="Account" text={`Signed in as ${admin.email}`} />
      <form onSubmit={onSubmit} className="max-w-md space-y-4 rounded-3xl bg-paper p-6 shadow-sm ring-1 ring-ink/5 sm:p-8">
        <h2 className="text-xl">Change password</h2>
        <label className="block">
          <span className="label">Current password</span>
          <input className="field" type="password" autoComplete="current-password" value={form.currentPassword} onChange={set('currentPassword')} required />
        </label>
        <label className="block">
          <span className="label">New password</span>
          <input className="field" type="password" autoComplete="new-password" value={form.newPassword} onChange={set('newPassword')} required />
        </label>
        <label className="block">
          <span className="label">Confirm new password</span>
          <input className="field" type="password" autoComplete="new-password" value={form.confirm} onChange={set('confirm')} required />
        </label>
        {error && <p className="rounded-xl bg-clay/10 px-4 py-3 text-sm text-clay-dark">{error}</p>}
        <button type="submit" disabled={busy} className="btn-dark">
          {busy && <LoaderCircle size={16} className="animate-spin" />} Update password
        </button>
      </form>
    </>
  );
}
