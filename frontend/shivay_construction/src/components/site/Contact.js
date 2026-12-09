import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CircleCheck, Clock, LoaderCircle, Mail, MapPin, Phone, Send } from 'lucide-react';
import SectionHeading from '../ui/SectionHeading';
import { EASE, Reveal } from '../ui/Reveal';
import { api } from '../../lib/api';
import { BUDGET_OPTIONS, SERVICE_OPTIONS, SITE } from '../../config';

const EMPTY = { name: '', email: '', phone: '', service: '', budget: '', message: '', website: '' };

function validate(f) {
  const e = {};
  if (f.name.trim().length < 2) e.name = 'Please enter your name';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.email.trim())) e.email = 'Enter a valid email address';
  if (f.phone.trim() && !/^[+\d][\d\s-]{6,}$/.test(f.phone.trim())) e.phone = 'Enter a valid phone number';
  if (f.message.trim().length < 10) e.message = 'A line or two about your project, please';
  return e;
}

export default function Contact() {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const [serverError, setServerError] = useState('');

  const set = (k) => (e) => {
    setForm((f) => ({ ...f, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: undefined }));
  };

  async function onSubmit(e) {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length) return;
    setStatus('sending');
    setServerError('');
    try {
      await api('/queries', { method: 'POST', body: form });
      setStatus('sent');
      setForm(EMPTY);
    } catch (err) {
      setServerError(err.message);
      setStatus('error');
    }
  }

  const info = [
    { icon: Phone, label: 'Call', value: SITE.phone, href: SITE.phoneHref },
    { icon: Mail, label: 'Email', value: SITE.email, href: `mailto:${SITE.email}` },
    { icon: MapPin, label: 'Office', value: SITE.address },
    { icon: Clock, label: 'Hours', value: SITE.hours },
  ];

  return (
    <section id="contact" className="bg-blueprint py-14 sm:py-22">
      <div className="container-site">
        <SectionHeading
          index="08"
          label="Start a conversation"
          title="Tell us what you want to build."
          intro="Share a few details and an engineer will call you within one working day to set up a free site visit."
        />

        <div className="grid gap-8 lg:grid-cols-12">
          {/* Contact details */}
          <Reveal className="flex flex-col gap-4 lg:col-span-5">
            <div className="grid gap-px overflow-hidden rounded-3xl border border-ink/10 bg-ink/10 sm:grid-cols-2 lg:grid-cols-1">
              {info.map(({ icon: Icon, label, value, href }) => {
                const Inner = (
                  <>
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-stone text-clay transition group-hover:bg-clay group-hover:text-paper">
                      <Icon size={18} />
                    </span>
                    <span>
                      <span className="label !mb-0.5">{label}</span>
                      <span className="block text-sm font-medium text-ink">{value}</span>
                    </span>
                  </>
                );
                return href ? (
                  <a key={label} href={href} className="group flex items-start gap-4 bg-paper p-5 transition hover:bg-white">
                    {Inner}
                  </a>
                ) : (
                  <div key={label} className="group flex items-start gap-4 bg-paper p-5">
                    {Inner}
                  </div>
                );
              })}
            </div>
            <div className="min-h-[14rem] flex-1 overflow-hidden rounded-3xl border border-ink/10">
              <iframe
                title="Office location"
                src={`https://www.google.com/maps?q=${encodeURIComponent(SITE.address)}&output=embed`}
                className="h-full min-h-[14rem] w-full grayscale-[60%] contrast-[1.05]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>

          {/* Form */}
          <Reveal delay={0.15} className="relative lg:col-span-7">
            <div className="relative overflow-hidden rounded-3xl border border-ink/10 bg-paper p-6 shadow-[0_30px_80px_-40px_rgba(27,29,26,0.35)] sm:p-10">
              <AnimatePresence mode="wait">
                {status === 'sent' ? (
                  <motion.div
                    key="done"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, ease: EASE }}
                    className="flex min-h-[28rem] flex-col items-center justify-center text-center"
                  >
                    <motion.span
                      initial={{ scale: 0, rotate: -90 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{ type: 'spring', stiffness: 200, damping: 14, delay: 0.1 }}
                      className="grid h-20 w-20 place-items-center rounded-full bg-moss text-paper"
                    >
                      <CircleCheck size={36} />
                    </motion.span>
                    <h3 className="mt-6 font-display text-3xl font-light">Thank you, we have your details.</h3>
                    <p className="mt-3 max-w-sm text-ink-muted">
                      An engineer will call you within one working day. For anything urgent, call {SITE.phone}.
                    </p>
                    <button type="button" onClick={() => setStatus('idle')} className="btn-ghost mt-8">
                      Send another enquiry
                    </button>
                  </motion.div>
                ) : (
                  <motion.form key="form" onSubmit={onSubmit} noValidate initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="grid gap-5 sm:grid-cols-2">
                    <Field label="Your name *" error={errors.name}>
                      <input className="field" value={form.name} onChange={set('name')} autoComplete="name" placeholder="Full name" />
                    </Field>
                    <Field label="Email *" error={errors.email}>
                      <input className="field" type="email" value={form.email} onChange={set('email')} autoComplete="email" placeholder="you@example.com" />
                    </Field>
                    <Field label="Phone" error={errors.phone}>
                      <input className="field" type="tel" value={form.phone} onChange={set('phone')} autoComplete="tel" placeholder="+91" />
                    </Field>
                    <Field label="Service">
                      <select className="field" value={form.service} onChange={set('service')}>
                        <option value="">Choose a service</option>
                        {SERVICE_OPTIONS.map((s) => (
                          <option key={s}>{s}</option>
                        ))}
                      </select>
                    </Field>
                    <div className="sm:col-span-2">
                      <span className="label">Approximate budget</span>
                      <div className="flex flex-wrap gap-2">
                        {BUDGET_OPTIONS.map((b) => (
                          <button
                            type="button"
                            key={b}
                            onClick={() => setForm((f) => ({ ...f, budget: f.budget === b ? '' : b }))}
                            className={`rounded-full border px-4 py-2 text-sm transition ${
                              form.budget === b ? 'border-clay bg-clay text-paper' : 'border-stone-dark text-ink-muted hover:border-ink hover:text-ink'
                            }`}
                          >
                            {b}
                          </button>
                        ))}
                      </div>
                    </div>
                    <Field label="Project details *" error={errors.message} className="sm:col-span-2">
                      <textarea
                        className="field min-h-[130px] resize-y"
                        value={form.message}
                        onChange={set('message')}
                        placeholder="Plot size, location, number of floors, when you would like to start…"
                      />
                    </Field>
                    {/* Honeypot: hidden from people, tempting for bots */}
                    <input type="text" name="website" value={form.website} onChange={set('website')} tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

                    <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
                      <p className="text-xs text-ink-muted">We never share your details. No spam, ever.</p>
                      <button type="submit" disabled={status === 'sending'} className="btn-primary">
                        {status === 'sending' ? (
                          <>
                            <LoaderCircle size={16} className="animate-spin" /> Sending…
                          </>
                        ) : (
                          <>
                            Send enquiry <Send size={15} />
                          </>
                        )}
                      </button>
                    </div>
                    {status === 'error' && (
                      <motion.p initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} className="rounded-xl bg-clay/10 px-4 py-3 text-sm text-clay-dark sm:col-span-2">
                        {serverError} You can also reach us at {SITE.phone}.
                      </motion.p>
                    )}
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({ label, error, children, className = '' }) {
  return (
    <label className={`block ${className}`}>
      <span className="label">{label}</span>
      {children}
      <AnimatePresence>
        {error && (
          <motion.span initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="mt-1.5 block text-xs text-clay-dark">
            {error}
          </motion.span>
        )}
      </AnimatePresence>
    </label>
  );
}
