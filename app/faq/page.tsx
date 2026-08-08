'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { formatPrice } from '@/lib/utils';
import { DELIVERY_CONFIG } from '@/lib/constants';

// ─── Accordion item ────────────────────────────────────────────────────────────

function AccordionItem({ q, a }: { q: string; a: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-neutral-100 last:border-0">
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between gap-4 py-4 text-left group"
        aria-expanded={open}
      >
        <span className="text-sm sm:text-base font-medium text-neutral-800 group-hover:text-amber-700 transition-colors leading-snug">
          {q}
        </span>
        <span className={`shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${open ? 'border-amber-500 bg-amber-500 text-white' : 'border-neutral-300 text-neutral-400'}`}>
          <svg xmlns="http://www.w3.org/2000/svg" className={`h-3 w-3 transition-transform duration-200 ${open ? 'rotate-45' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
          </svg>
        </span>
      </button>
      {open && (
        <div className="pb-4 text-sm text-neutral-500 leading-relaxed space-y-2 animate-fade-in">
          {a}
        </div>
      )}
    </div>
  );
}

// ─── Section wrapper ──────────────────────────────────────────────────────────

function FaqSection({ id, emoji, title, items }: {
  id: string;
  emoji: string;
  title: string;
  items: { q: string; a: React.ReactNode }[];
}) {
  return (
    <section id={id} className="bg-white rounded-2xl border border-neutral-200 shadow-sm overflow-hidden">
      <div className="px-6 pt-6 pb-4 border-b border-neutral-100 flex items-center gap-3">
        <span className="text-2xl">{emoji}</span>
        <h2 className="font-display font-semibold text-xl text-neutral-900">{title}</h2>
      </div>
      <div className="px-6 divide-y divide-neutral-100">
        {items.map((item) => (
          <AccordionItem key={item.q} q={item.q} a={item.a} />
        ))}
      </div>
    </section>
  );
}

// ─── FAQ data ─────────────────────────────────────────────────────────────────

const FAQS = [
  {
    id: 'delivery',
    emoji: '🛵',
    title: 'Delivery',
    items: [
      {
        q: 'Where do you deliver?',
        a: <p>We currently deliver within an <strong>8 km radius of our kitchen in Ballygunge, Kolkata</strong> -- covering Ballygunge, Park Street, Salt Lake, New Town, Tollygunge, and Howrah (select areas). Enter your PIN code at checkout to confirm we reach you.</p>,
      },
      {
        q: 'How long does delivery take?',
        a: <p>Most orders arrive in <strong>35–45 minutes</strong>. The timer starts when your order is confirmed, not when it's placed. During peak hours (12–2 PM, 7–10 PM) add 10–15 minutes.</p>,
      },
      {
        q: 'How much does delivery cost?',
        a: (
          <p>
            Delivery is <strong>{formatPrice(DELIVERY_CONFIG.deliveryFee)}</strong> for orders under{' '}
            <strong>{formatPrice(DELIVERY_CONFIG.freeDeliveryThreshold)}</strong>. Orders above that threshold get
            free delivery automatically — no code needed.
          </p>
        ),
      },
      {
        q: 'Is there a minimum order?',
        a: <p>Yes — the minimum order value is <strong>{formatPrice(DELIVERY_CONFIG.minimumOrder)}</strong>. This helps us ensure every delivery is handled with care and arrives at the right temperature.</p>,
      },
      {
        q: 'Can I schedule a delivery for later?',
        a: <p>Not yet — we operate on-demand only right now. Scheduled delivery is on our roadmap. In the meantime, you can place your order up to 45 minutes before you want it to arrive.</p>,
      },
      {
        q: 'What if my order is late or wrong?',
        a: <p>Contact us immediately via WhatsApp at <strong>+91 98765 43210</strong> or email <strong>hello@foodjunction.com</strong>. We&apos;ll either send the correct item or process a full refund — your choice, no questions asked.</p>,
      },
    ],
  },
  {
    id: 'ordering',
    emoji: '📋',
    title: 'Ordering & Payment',
    items: [
      {
        q: 'What payment methods do you accept?',
        a: <p>We accept <strong>Credit and Debit Cards</strong> (Visa, Mastercard, RuPay), <strong>UPI</strong> (GPay, PhonePe, Paytm, BHIM), and <strong>Cash on Delivery</strong>.</p>,
      },
      {
        q: 'Is it safe to pay online?',
        a: <p>Absolutely. Card details are processed securely and are never stored on our servers. Our checkout uses industry-standard encryption.</p>,
      },
      {
        q: 'Can I change or cancel an order after placing it?',
        a: <p>You have a <strong>3-minute window</strong> to cancel after placing — call us immediately. Once your order moves to "Preparing" status, we cannot cancel it as cooking has already started.</p>,
      },
      {
        q: 'Do you offer bulk or corporate orders?',
        a: <p>Yes. For orders of 10+ meals or regular corporate catering, email us at <Link href="mailto:hello@foodjunction.com" className="text-amber-600 hover:underline">hello@foodjunction.com</Link> at least 24 hours in advance. We offer a 10% discount for recurring weekly orders.</p>,
      },
      {
        q: 'Will I get a receipt or invoice?',
        a: <p>An order summary is shown on the confirmation page and available in your browser. Email invoices are on our roadmap — for now, screenshot your confirmation page if you need a record.</p>,
      },
    ],
  },
  {
    id: 'food',
    emoji: '🍛',
    title: 'Food & Ingredients',
    items: [
      {
        q: 'Is the food freshly cooked for every order?',
        a: <p>Yes — we cook to order. Gravies are prepared fresh each morning but dishes are assembled and finished per order. Nothing is reheated from previous batches.</p>,
      },
      {
        q: 'Do you use any preservatives or artificial flavours?',
        a: <p>Never. No MSG, no artificial colouring, no preservatives. Flavour comes from freshly ground spice blends, good-quality produce, and technique.</p>,
      },
      {
        q: 'How spicy is the food?',
        a: <p>Every item has a customisable spice level: <strong>Mild, Medium, Hot, or Extra Hot</strong>. Default spice level is Medium unless you choose otherwise at checkout. Our "Mild" is still flavourful — just not hot.</p>,
      },
      {
        q: 'Are there vegetarian and vegan options?',
        a: <p>Yes. Around 40% of our menu is vegetarian or vegan. Look for the 🥬 (veg) and 🌱 (vegan) badges on the menu page, or use the dietary filter to narrow your choices.</p>,
      },
      {
        q: 'Do you cater for gluten-free or dairy-free diets?',
        a: <p>Several dishes are naturally gluten-free or dairy-free and are clearly labelled. However, our kitchen handles both gluten and dairy, so we cannot guarantee zero cross-contamination. If you have a severe allergy, please contact us before ordering.</p>,
      },
      {
        q: 'Where do your ingredients come from?',
        a: <p>Produce is sourced daily from New Market, Kolkata. Dairy from a cooperative in Nadia district. Saffron directly from Pampore, Kashmir. Basmati rice is aged for a minimum of one year from a supplier in Haryana.</p>,
      },
    ],
  },
  {
    id: 'packaging',
    emoji: '📦',
    title: 'Packaging & Sustainability',
    items: [
      {
        q: 'Is your packaging eco-friendly?',
        a: <p>We use <strong>bagasse (sugarcane fibre) containers</strong> for hot food — they're compostable and microwave-safe. Bags are made from recycled kraft paper. We're actively working to eliminate all single-use plastic from our packaging by end of 2025.</p>,
      },
      {
        q: 'Can I reheat the food in the containers?',
        a: <p>Yes — our main course containers are <strong>microwave-safe</strong>. Remove the lid before reheating. Desserts should be transferred to a bowl. Do not put our containers in a conventional oven.</p>,
      },
      {
        q: 'Are orders sealed for tamper-evidence?',
        a: <p>Every container is sealed with a tamper-evident sticker before it leaves the kitchen. If your seal is broken on arrival, do not consume the food and contact us immediately for a replacement.</p>,
      },
    ],
  },
];

const SECTIONS = [
  { id: 'delivery', label: '🛵 Delivery' },
  { id: 'ordering', label: '📋 Ordering' },
  { id: 'food', label: '🍛 Food' },
  { id: 'packaging', label: '📦 Packaging' },
];

export default function FAQPage() {
  return (
    <main className="min-h-screen bg-neutral-50">
      {/* Hero */}
      <div className="bg-white border-b border-neutral-200">
        <div className="container-custom py-12 sm:py-16">
          <p className="text-amber-600 text-sm font-medium uppercase tracking-widest mb-3">Help Centre</p>
          <h1 className="text-neutral-900 mb-4">Frequently Asked Questions</h1>
          <p className="text-neutral-500 text-base sm:text-lg max-w-xl leading-relaxed">
            Answers to the questions we get most often. Didn't find yours?{' '}
            <Link href="/contact" className="text-amber-600 hover:underline font-medium">Contact us directly.</Link>
          </p>
        </div>
      </div>

      <div className="container-custom py-10">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">

          {/* Sticky sidebar nav */}
          <aside className="hidden lg:block">
            <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-5 sticky top-24">
              <p className="text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-4">Jump to</p>
              <nav className="space-y-1">
                {SECTIONS.map((s) => (
                  <a
                    key={s.id}
                    href={`#${s.id}`}
                    className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-neutral-600 hover:bg-amber-50 hover:text-amber-700 transition-colors"
                  >
                    {s.label}
                  </a>
                ))}
              </nav>
              <div className="mt-6 pt-5 border-t border-neutral-100">
                <p className="text-xs text-neutral-500 mb-3">Still have questions?</p>
                <Link
                  href="/contact"
                  className="block text-center text-sm font-semibold text-amber-600 border border-amber-300 hover:bg-amber-50 px-4 py-2.5 rounded-xl transition-colors"
                >
                  Contact Support
                </Link>
              </div>
            </div>
          </aside>

          {/* FAQ sections */}
          <div className="lg:col-span-3 space-y-6 pb-10">
            {FAQS.map((section) => (
              <FaqSection
                key={section.id}
                id={section.id}
                emoji={section.emoji}
                title={section.title}
                items={section.items}
              />
            ))}

            {/* Still need help */}
            <div className="bg-amber-50 border border-amber-200 rounded-2xl p-8 text-center">
              <h3 className="font-display font-semibold text-xl text-neutral-900 mb-2">Still have questions?</h3>
              <p className="text-sm text-neutral-600 mb-5">
                Our team is available every day during kitchen hours. We typically respond within 2 hours.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 bg-amber-600 hover:bg-amber-700 text-white font-semibold px-6 py-3 rounded-xl transition-colors"
                >
                  Send us a message
                </Link>
                <a
                  href="https://wa.me/919876543210"
                  className="inline-flex items-center justify-center gap-2 border-2 border-amber-300 text-amber-700 hover:bg-amber-50 font-semibold px-6 py-3 rounded-xl transition-colors"
                >
                  WhatsApp us
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
