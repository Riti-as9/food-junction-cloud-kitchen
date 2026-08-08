'use client';

import React from 'react';
import Image from 'next/image';
import { MenuItem } from '@/types';
import { formatPrice } from '@/lib/utils';
import { DietaryBadge } from '@/components/ui/Badge';

interface MenuItemCardProps {
  item: MenuItem;
  onOpenDetail: (item: MenuItem) => void;
}

export default function MenuItemCard({ item, onOpenDetail }: MenuItemCardProps) {
  return (
    <article className="bg-white rounded-xl border border-neutral-200 shadow-sm overflow-hidden flex flex-col group hover:shadow-lg hover:-translate-y-0.5 transition-all duration-200 focus-within:ring-2 focus-within:ring-amber-400 focus-within:ring-offset-2">
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden bg-neutral-100">
        <Image
          src={item.image}
          alt={`${item.name} — ${item.description.slice(0, 60)}…`}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
        />
        {/* Dietary badges */}
        {item.dietary.length > 0 && (
          <div className="absolute top-2 left-2 flex flex-wrap gap-1">
            {item.dietary.slice(0, 2).map((tag) => (
              <DietaryBadge key={tag} tag={tag} />
            ))}
          </div>
        )}
        {/* Prep time */}
        <div className="absolute bottom-2 right-2 bg-black/60 text-white text-xs px-2 py-0.5 rounded-full backdrop-blur-sm flex items-center gap-1" aria-label={`${item.preparationTime} minute prep time`}>
          <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          {item.preparationTime} min
        </div>
      </div>

      {/* Body */}
      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-display text-base font-semibold text-neutral-900 leading-snug mb-1">
          {item.name}
        </h3>
        <p className="text-sm text-neutral-500 leading-relaxed line-clamp-2 flex-1">
          {item.description}
        </p>

        {/* Footer */}
        <div className="mt-4 flex items-center justify-between gap-2">
          <span className="text-lg font-bold text-neutral-900" aria-label={`Price: ${formatPrice(item.price)}`}>
            {formatPrice(item.price)}
          </span>
          <button
            onClick={() => onOpenDetail(item)}
            className="flex items-center gap-1.5 bg-amber-600 hover:bg-amber-700 active:scale-95 text-white text-sm font-medium px-4 py-2 rounded-lg transition-all duration-150"
            aria-label={`Customise and add ${item.name} to cart`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
            </svg>
            Add
          </button>
        </div>
      </div>
    </article>
  );
}
