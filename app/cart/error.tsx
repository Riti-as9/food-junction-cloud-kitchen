'use client';

import React from 'react';
import Link from 'next/link';

export default function CartError({ reset }: { reset: () => void }) {
  return (
    <div className="min-h-[60vh] flex items-center justify-center bg-neutral-50 px-4">
      <div className="text-center max-w-sm">
        <div className="text-5xl mb-5">🛒</div>
        <h2 className="font-display text-xl font-semibold text-neutral-900 mb-2">
          Cart failed to load
        </h2>
        <p className="text-sm text-neutral-500 mb-6 leading-relaxed">
          There was a problem loading your cart. Your items are still saved.
        </p>
        <div className="flex gap-3 justify-center">
          <button
            onClick={reset}
            className="bg-amber-600 hover:bg-amber-700 text-white font-semibold px-5 py-2.5 rounded-xl text-sm transition-colors"
          >
            Retry
          </button>
          <Link
            href="/menu"
            className="border-2 border-neutral-200 hover:border-neutral-300 text-neutral-700 font-semibold px-5 py-2.5 rounded-xl text-sm transition-colors"
          >
            Browse Menu
          </Link>
        </div>
      </div>
    </div>
  );
}
