import React from 'react';
import Link from 'next/link';

const SUGGESTIONS = [
  { href: '/menu', label: 'Browse the Menu', icon: '🍛' },
  { href: '/about', label: 'Our Story', icon: '📖' },
  { href: '/contact', label: 'Contact Us', icon: '💬' },
  { href: '/faq', label: 'FAQs', icon: '❓' },
];

export default function NotFound() {
  return (
    <main className="min-h-[80vh] flex items-center justify-center bg-neutral-50 px-4 py-16">
      <div className="text-center max-w-lg w-full">
        {/* Illustration area */}
        <div className="relative w-48 h-48 mx-auto mb-8">
          <div className="absolute inset-0 rounded-full bg-amber-50 border-2 border-amber-100" />
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-7xl leading-none" role="img" aria-label="Confused chef emoji">🍳</span>
          </div>
          {/* Floating 404 */}
          <div className="absolute -top-2 -right-2 bg-amber-600 text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-md">
            404
          </div>
        </div>

        <h1 className="text-neutral-900 mb-3">
          Nothing Cooking Here
        </h1>
        <p className="text-neutral-500 text-base leading-relaxed mb-8 max-w-sm mx-auto">
          The page you're looking for has gone off-menu. It may have moved, been renamed, or
          never existed in the first place — even our best chefs make mistakes sometimes.
        </p>

        {/* Primary CTA */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white font-semibold px-8 py-4 rounded-xl transition-all hover:scale-105 active:scale-95 shadow-lg shadow-amber-200 mb-8"
        >
          Back to Home
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
          </svg>
        </Link>

        {/* Quick links */}
        <div>
          <p className="text-xs font-semibold text-neutral-400 uppercase tracking-wider mb-4">Or try one of these</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {SUGGESTIONS.map((s) => (
              <Link
                key={s.href}
                href={s.href}
                className="flex flex-col items-center gap-2 bg-white border border-neutral-200 rounded-xl p-4 hover:border-amber-300 hover:bg-amber-50 hover:shadow-sm transition-all group"
              >
                <span className="text-2xl group-hover:scale-110 transition-transform">{s.icon}</span>
                <span className="text-xs font-medium text-neutral-600 group-hover:text-amber-700 transition-colors text-center leading-tight">
                  {s.label}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
