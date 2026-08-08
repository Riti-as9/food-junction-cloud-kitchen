'use client';

import React from 'react';
import Link from 'next/link';

export default function MenuError({ reset }: { reset: () => void }) {
  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-neutral-50 px-4">
      <div className="text-center max-w-sm">
        <div className="text-5xl mb-5">🍽️</div>
        <h2 className="font-display text-xl font-semibold text-neutral-900 mb-2">
          Couldn&apos;t load the menu
        </h2>
        <p className="text-sm text-neutral-500 mb-6 leading-relaxed">
          Something went wrong fetching our dishes. Please try again or come back shortly.
        </p>
        <div className="flex gap-3 justify-center">
          <button
            onClick={reset}
            className="bg-amber-600 hover:bg-amber-700 text-white font-semibold px-5 py-2.5 rounded-xl text-sm transition-colors"
          >
            Retry
          </button>
          <Link
            href="/"
            className="border-2 border-neutral-200 hover:border-neutral-300 text-neutral-700 font-semibold px-5 py-2.5 rounded-xl text-sm transition-colors"
          >
            Home
          </Link>
        </div>
      </div>
    </div>
  );
}
