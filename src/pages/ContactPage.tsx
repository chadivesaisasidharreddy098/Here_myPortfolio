import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2, FileDown, Mail } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';
import { identity } from '../data/universe';
import { downloadResumePdf } from '../utils/cvPdf';

interface FormState { name: string; email: string; topic: string; message: string; }
interface FormErrors { name?: string; email?: string; message?: string; }

const initial: FormState = { name: '', email: '', topic: 'Internship / Job Opportunity', message: '' };

function validate(form: FormState): FormErrors {
  const err: FormErrors = {};
  if (form.name.trim().length < 2) err.name = 'Please enter your name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) err.email = 'Please enter a valid email address.';
  if (form.message.trim().length < 20) err.message = 'Please include at least 20 characters in your message.';
  return err;
}

export function ContactPage() {
  usePageMeta('Contact', `Contact ${identity.fullName} for software, AI, cloud, MuleSoft, or internship opportunities.`);
  const [form, setForm] = useState<FormState>(initial);
  const [errors, setErrors] = useState<FormErrors>({});
  const [ready, setReady] = useState(false);

  const onChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
    if (errors[name as keyof FormErrors]) setErrors((p) => ({ ...p, [name]: undefined }));
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length === 0) setReady(true);
  };

  const mailtoUrl = `mailto:${identity.email}?subject=${encodeURIComponent(`[${form.topic}] Message from ${form.name}`)}&body=${encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\n${form.message}`)}`;

  return (
    <div className="paper-grain pt-24 pb-20 sm:pt-32 sm:pb-24">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12">
        <header className="border-b border-strong pb-10 sm:pb-12">
          <p className="font-mono-idx text-[10px] tracking-[0.22em] text-accent uppercase">Contact</p>
          <h1 className="mt-4 max-w-4xl font-display text-[clamp(2.3rem,6vw,5.4rem)] font-light leading-[1.03] text-ink">
            Let&apos;s build something meaningful together.
          </h1>
        </header>

        <div className="mt-10 grid grid-cols-1 gap-12 sm:mt-14 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-8 sm:space-y-10 lg:col-span-5">
            <div>
              <p className="font-mono-idx text-[10px] tracking-[0.2em] text-subtle uppercase">Email &amp; Phone</p>
              <a href={`mailto:${identity.email}`} className="editorial-underline mt-2 break-all font-display text-2xl font-light text-ink hover:text-accent sm:text-3xl">{identity.email}</a>
              <p className="mt-2 font-mono-idx text-xs text-muted">{identity.phone}</p>
            </div>
            <div className="divide-y divide-rule border-t border-b border-rule">
              {Object.values(identity.profiles).map((p) => (
                <a key={p.label} href={p.url} target="_blank" rel="noreferrer" className="group flex flex-col gap-1 py-4 text-sm transition-colors hover:text-accent sm:flex-row sm:items-center sm:justify-between">
                  <span className="font-mono-idx text-xs tracking-[0.14em] uppercase">{p.label}</span>
                  <span className="inline-flex items-center gap-1.5 break-all text-xs text-muted group-hover:text-accent">
                    <span>{p.handle}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                  </span>
                </a>
              ))}
            </div>
            <button type="button" onClick={() => void downloadResumePdf()} className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-strong/40 px-6 py-3 font-mono-idx text-xs tracking-[0.16em] text-ink uppercase transition-colors hover:border-accent hover:text-accent sm:w-auto">
              <FileDown className="h-3.5 w-3.5" />
              <span>Download Resume (PDF)</span>
            </button>
          </div>

          <div className="lg:col-span-7">
            {ready ? (
              <div role="status" aria-live="polite" className="border border-rule bg-elevated p-6 sm:p-12">
                <CheckCircle2 className="h-7 w-7 text-accent" />
                <h2 className="mt-4 font-display text-3xl font-light text-ink sm:text-4xl">Message Ready to Send</h2>
                <p className="mt-3 max-w-lg text-sm leading-relaxed text-muted">
                  Your message passed validation. Click below to open your email app with everything pre-filled.
                </p>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:gap-4">
                  <a href={mailtoUrl} className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-6 py-3 font-mono-idx text-xs tracking-[0.16em] text-canvas uppercase hover:bg-accent">
                    <Mail className="h-3.5 w-3.5" />
                    <span>Open Email App</span>
                  </a>
                  <button type="button" onClick={() => { setReady(false); setForm(initial); }} className="rounded-full border border-rule px-6 py-3 font-mono-idx text-xs tracking-[0.16em] text-muted uppercase hover:border-strong hover:text-ink">
                    Write Another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="space-y-8 border-t border-rule pt-8">
                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2">
                  <div>
                    <label htmlFor="c-name" className="block font-mono-idx text-[10px] tracking-[0.2em] text-subtle uppercase">Name *</label>
                    <input id="c-name" name="name" type="text" value={form.name} onChange={onChange} placeholder="Your full name" aria-invalid={Boolean(errors.name)} className="mt-2 w-full border-b border-rule bg-transparent pb-3 text-base text-ink placeholder:text-subtle/70 focus:border-accent focus:outline-none" />
                    {errors.name && <p className="mt-2 font-mono-idx text-[11px] text-accent">{errors.name}</p>}
                  </div>
                  <div>
                    <label htmlFor="c-email" className="block font-mono-idx text-[10px] tracking-[0.2em] text-subtle uppercase">Email *</label>
                    <input id="c-email" name="email" type="email" value={form.email} onChange={onChange} placeholder="you@company.com" aria-invalid={Boolean(errors.email)} className="mt-2 w-full border-b border-rule bg-transparent pb-3 text-base text-ink placeholder:text-subtle/70 focus:border-accent focus:outline-none" />
                    {errors.email && <p className="mt-2 font-mono-idx text-[11px] text-accent">{errors.email}</p>}
                  </div>
                </div>
                <div>
                  <label htmlFor="c-topic" className="block font-mono-idx text-[10px] tracking-[0.2em] text-subtle uppercase">Topic</label>
                  <select id="c-topic" name="topic" value={form.topic} onChange={onChange} className="mt-2 w-full border-b border-rule bg-canvas pb-3 text-base text-ink focus:border-accent focus:outline-none">
                    <option>Internship / Job Opportunity</option>
                    <option>CTIaaS Project Collaboration</option>
                    <option>MuleSoft / API Integration</option>
                    <option>General Inquiry</option>
                  </select>
                </div>
                <div>
                  <label htmlFor="c-message" className="block font-mono-idx text-[10px] tracking-[0.2em] text-subtle uppercase">Message *</label>
                  <textarea id="c-message" name="message" rows={5} value={form.message} onChange={onChange} placeholder="Tell me about the role, project, or idea..." aria-invalid={Boolean(errors.message)} className="mt-2 w-full resize-y border-b border-rule bg-transparent pb-3 text-base text-ink placeholder:text-subtle/70 focus:border-accent focus:outline-none" />
                  {errors.message && <p className="mt-2 font-mono-idx text-[11px] text-accent">{errors.message}</p>}
                </div>
                <div className="flex flex-col gap-4 pt-2 sm:flex-row sm:items-center sm:justify-between">
                  <span className="font-mono-idx text-[10px] text-subtle uppercase">Validated locally · No tracking</span>
                  <button type="submit" data-cursor="SEND" className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-7 py-3.5 font-mono-idx text-xs tracking-[0.16em] text-canvas uppercase transition-colors hover:bg-accent sm:w-auto">
                    <span>Prepare Message</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
