'use client';

import React, { useState } from 'react';
import { isValidEmail } from '@/lib/utils';

type Status = 'idle' | 'submitting' | 'success' | 'error';

interface FormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

function validate(f: FormState): FormErrors {
  const e: FormErrors = {};
  if (!f.name.trim()) e.name = 'Your name is required';
  if (!f.email.trim() || !isValidEmail(f.email)) e.email = 'A valid email address is required';
  if (!f.subject.trim()) e.subject = 'Please add a subject';
  if (f.message.trim().length < 10) e.message = 'Message must be at least 10 characters';
  return e;
}

const HOURS = [
  { day: 'Monday – Friday', time: '11:00 AM – 10:00 PM' },
  { day: 'Saturday', time: '10:00 AM – 11:00 PM' },
  { day: 'Sunday', time: '10:00 AM – 10:00 PM' },
];

const CONTACT_METHODS = [
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    ),
    label: 'Email',
    value: 'hello@foodjunction.com',
    href: 'mailto:hello@foodjunction.com',
    sub: 'We reply within 4 hours',
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
    label: 'Phone',
    value: '+91 98765 43210',
    href: 'tel:+919876543210',
    sub: 'Available during kitchen hours',
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    ),
    label: 'WhatsApp',
    value: '+91 98765 43210',
    href: 'https://wa.me/919876543210',
    sub: 'Fastest way to reach us',
  },
];

export default function ContactPage() {
  const [form, setForm] = useState<FormState>({ name: '', email: '', subject: '', message: '' });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<Status>('idle');

  const u = (key: keyof FormState, val: string) => setForm((f) => ({ ...f, [key]: val }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs = validate(form);
    setErrors(errs);
    if (Object.keys(errs).length > 0) return;
    setStatus('submitting');
    await new Promise((r) => setTimeout(r, 1400)); // mock send
    setStatus('success');
  };

  const inputBase =
    'w-full px-3.5 py-3 rounded-xl border text-sm text-neutral-900 placeholder:text-neutral-400 transition-colors focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent';

  return (
    <main className="min-h-screen bg-neutral-50">
      {/* Hero */}
      <div className="bg-white border-b border-neutral-200">
        <div className="container-custom py-12 sm:py-16">
          <p className="text-amber-600 text-sm font-medium uppercase tracking-widest mb-3">Get in Touch</p>
          <h1 className="text-neutral-900 mb-4">Contact Us</h1>
          <p className="text-neutral-500 text-base sm:text-lg max-w-xl leading-relaxed">
            Questions about an order, feedback on a dish, or just want to say hello — we're real
            people and we read every message.
          </p>
        </div>
      </div>

      <div className="container-custom py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

          {/* ── Contact form ── */}
          <div className="lg:col-span-2">
            {status === 'success' ? (
              <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-10 text-center">
                <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-5">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                </div>
                <h2 className="font-display font-semibold text-xl text-neutral-900 mb-2">Message Sent!</h2>
                <p className="text-neutral-500 text-sm leading-relaxed mb-6 max-w-sm mx-auto">
                  Thanks for reaching out, {form.name.split(' ')[0]}. We'll get back to you at{' '}
                  <strong>{form.email}</strong> within a few hours.
                </p>
                <button
                  onClick={() => { setForm({ name: '', email: '', subject: '', message: '' }); setStatus('idle'); }}
                  className="text-sm font-medium text-amber-600 hover:underline"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-6 sm:p-8 space-y-5" noValidate>
                <h2 className="font-display font-semibold text-xl text-neutral-900">Send a Message</h2>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-1.5">
                      Your Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      value={form.name} onChange={(e) => u('name', e.target.value)}
                      placeholder="Priya Sharma"
                      aria-invalid={!!errors.name}
                      className={`${inputBase} ${errors.name ? 'border-red-400 bg-red-50' : 'border-neutral-200 hover:border-neutral-300 bg-white'}`}
                    />
                    {errors.name && <p className="mt-1 text-xs text-red-600">{errors.name}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-neutral-700 mb-1.5">
                      Email Address <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email" value={form.email} onChange={(e) => u('email', e.target.value)}
                      placeholder="priya@example.com"
                      aria-invalid={!!errors.email}
                      className={`${inputBase} ${errors.email ? 'border-red-400 bg-red-50' : 'border-neutral-200 hover:border-neutral-300 bg-white'}`}
                    />
                    {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-1.5">
                    Subject <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={form.subject} onChange={(e) => u('subject', e.target.value)}
                    aria-invalid={!!errors.subject}
                    className={`${inputBase} cursor-pointer ${errors.subject ? 'border-red-400 bg-red-50' : 'border-neutral-200 hover:border-neutral-300 bg-white'}`}
                  >
                    <option value="">Select a topic…</option>
                    <option value="order">Issue with an order</option>
                    <option value="feedback">Feedback on a dish</option>
                    <option value="delivery">Delivery question</option>
                    <option value="corporate">Corporate / bulk order enquiry</option>
                    <option value="media">Press / media enquiry</option>
                    <option value="other">Other</option>
                  </select>
                  {errors.subject && <p className="mt-1 text-xs text-red-600">{errors.subject}</p>}
                </div>

                <div>
                  <label className="block text-sm font-medium text-neutral-700 mb-1.5">
                    Message <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    value={form.message} onChange={(e) => u('message', e.target.value)}
                    rows={5} placeholder="Tell us what's on your mind…"
                    aria-invalid={!!errors.message}
                    className={`${inputBase} resize-none ${errors.message ? 'border-red-400 bg-red-50' : 'border-neutral-200 hover:border-neutral-300 bg-white'}`}
                  />
                  {errors.message && <p className="mt-1 text-xs text-red-600">{errors.message}</p>}
                </div>

                <button
                  type="submit" disabled={status === 'submitting'}
                  className="w-full sm:w-auto flex items-center justify-center gap-2 bg-amber-600 hover:bg-amber-700 active:scale-95 disabled:opacity-60 text-white font-semibold px-8 py-3.5 rounded-xl transition-all"
                >
                  {status === 'submitting' ? (
                    <>
                      <svg className="animate-spin h-4 w-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" aria-hidden="true">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                      </svg>
                      Sending…
                    </>
                  ) : 'Send Message'}
                </button>
              </form>
            )}
          </div>

          {/* ── Sidebar ── */}
          <aside className="space-y-5">
            {/* Contact methods */}
            <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-6">
              <h3 className="font-display font-semibold text-lg text-neutral-900 mb-5">Other Ways to Reach Us</h3>
              <div className="space-y-4">
                {CONTACT_METHODS.map((m) => (
                  <a key={m.label} href={m.href} className="flex items-start gap-3 group">
                    <div className="w-9 h-9 rounded-lg bg-amber-50 border border-amber-100 flex items-center justify-center text-amber-600 shrink-0 group-hover:bg-amber-600 group-hover:text-white transition-colors">
                      {m.icon}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-neutral-900 group-hover:text-amber-600 transition-colors">{m.value}</p>
                      <p className="text-xs text-neutral-400 mt-0.5">{m.sub}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Hours */}
            <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-6">
              <h3 className="font-display font-semibold text-lg text-neutral-900 mb-4">Kitchen Hours</h3>
              <div className="space-y-3">
                {HOURS.map((h) => (
                  <div key={h.day} className="flex justify-between text-sm gap-4">
                    <span className="text-neutral-600">{h.day}</span>
                    <span className="font-medium text-neutral-900 tabular-nums whitespace-nowrap">{h.time}</span>
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-4 border-t border-neutral-100">
                <p className="text-xs text-neutral-400">Last orders accepted 30 minutes before closing. Deliveries may run up to 45 minutes after last order.</p>
              </div>
            </div>

            {/* Location / Map */}
            <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm overflow-hidden">
              <div className="relative h-40 bg-neutral-100">
                <img
                  src="https://images.unsplash.com/photo-1524661135-423995f22d0b?w=800&auto=format&fit=crop&q=80"
                  alt="Kolkata city aerial view"
                  className="w-full h-full object-cover opacity-60"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-amber-600 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                    Ballygunge, Kolkata
                  </div>
                </div>
              </div>
              <div className="p-5">
                <p className="text-sm font-medium text-neutral-900">Food Junction Cloud Kitchen</p>
                <p className="text-sm text-neutral-500 mt-1">12A, Sarat Bose Road, Ballygunge</p>
                <p className="text-sm text-neutral-500">Kolkata -- 700019, West Bengal</p>
                <p className="text-xs text-neutral-400 mt-3">Delivery kitchen only — not open to walk-in customers.</p>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
