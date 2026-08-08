'use client';

import React, { useEffect, useState, useCallback, useRef } from 'react';
import { MenuItem } from '@/types';
import { AddOn, useCart } from '@/lib/cart-context';
import { formatPrice, cn } from '@/lib/utils';
import { DietaryBadge } from '@/components/ui/Badge';
import Image from 'next/image';

const SPICE_LEVELS = [
  { value: 'mild' as const, label: 'Mild', emoji: '🟡' },
  { value: 'medium' as const, label: 'Medium', emoji: '🟠' },
  { value: 'hot' as const, label: 'Hot', emoji: '🔴' },
  { value: 'extra-hot' as const, label: 'Extra Hot', emoji: '🌶️' },
];

const ADD_ONS: AddOn[] = [
  { id: 'ao-1', label: 'Extra Naan (2 pcs)', price: 250 },
  { id: 'ao-2', label: 'Steamed Basmati Rice', price: 199 },
  { id: 'ao-3', label: 'Raita', price: 150 },
  { id: 'ao-4', label: 'Extra Gravy', price: 175 },
  { id: 'ao-5', label: 'Butter (2 pats)', price: 99 },
];

interface ItemDetailModalProps {
  item: MenuItem | null;
  onClose: () => void;
}

export default function ItemDetailModal({ item, onClose }: ItemDetailModalProps) {
  const { addItem } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [spiceLevel, setSpiceLevel] = useState<'mild' | 'medium' | 'hot' | 'extra-hot'>('medium');
  const [selectedAddOns, setSelectedAddOns] = useState<AddOn[]>([]);
  const [instructions, setInstructions] = useState('');
  const [added, setAdded] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  // Reset state when item changes
  useEffect(() => {
    if (item) {
      setQuantity(1);
      setSpiceLevel('medium');
      setSelectedAddOns([]);
      setInstructions('');
      setAdded(false);
      // Move focus into modal on open
      requestAnimationFrame(() => closeBtnRef.current?.focus());
    }
  }, [item?.id]);

  // Scroll lock + Escape key
  useEffect(() => {
    if (!item) return;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [item, onClose]);

  // Focus trap — keep Tab cycling inside the panel
  useEffect(() => {
    if (!item || !panelRef.current) return;
    const panel = panelRef.current;
    const focusable = 'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])';
    const handleTab = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return;
      const els = Array.from(panel.querySelectorAll<HTMLElement>(focusable)).filter(
        (el) => !el.hasAttribute('disabled') && el.offsetParent !== null
      );
      if (els.length === 0) return;
      const first = els[0];
      const last = els[els.length - 1];
      if (e.shiftKey) {
        if (document.activeElement === first) { e.preventDefault(); last.focus(); }
      } else {
        if (document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    };
    panel.addEventListener('keydown', handleTab);
    return () => panel.removeEventListener('keydown', handleTab);
  }, [item]);

  const toggleAddOn = useCallback((addOn: AddOn) => {
    setSelectedAddOns((prev) =>
      prev.find((a) => a.id === addOn.id)
        ? prev.filter((a) => a.id !== addOn.id)
        : [...prev, addOn]
    );
  }, []);

  const addOnTotal = selectedAddOns.reduce((s, a) => s + a.price, 0);
  const lineTotal = (item ? item.price + addOnTotal : 0) * quantity;

  const handleAddToCart = () => {
    if (!item) return;
    addItem({ menuItem: item, quantity, spiceLevel, addOns: selectedAddOns, specialInstructions: instructions });
    setAdded(true);
    setTimeout(onClose, 900);
  };

  if (!item) return null;

  return (
    /* Backdrop */
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      aria-describedby="modal-desc"
    >
      {/* Overlay */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Panel */}
      <div ref={panelRef} className="relative z-10 w-full sm:max-w-2xl max-h-[95dvh] sm:max-h-[90vh] flex flex-col bg-white sm:rounded-2xl shadow-2xl overflow-hidden animate-slide-up">

        {/* Hero image */}
        <div className="relative h-52 sm:h-64 shrink-0 bg-neutral-100">
          <Image
            src={item.image}
            alt={item.name}
            fill
            sizes="(max-width: 640px) 100vw, 672px"
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />

          {/* Close */}
          <button
            ref={closeBtnRef}
            onClick={onClose}
            className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/50 hover:bg-black/70 flex items-center justify-center text-white transition-colors"
            aria-label="Close item detail"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>

          {/* Price on image */}
          <div className="absolute bottom-3 left-4">
            <span className="text-white text-2xl font-bold">{formatPrice(item.price)}</span>
          </div>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 overflow-y-auto">
          <div className="p-5 sm:p-6 space-y-6">
            {/* Name + tags */}
            <div>
              <div className="flex flex-wrap gap-1.5 mb-2">
                {item.dietary.map((tag) => (
                  <DietaryBadge key={tag} tag={tag} showLabel />
                ))}
                <span className="inline-flex items-center gap-1 text-xs text-neutral-500 border border-neutral-200 bg-neutral-50 px-2 py-0.5 rounded-full">
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                  {item.preparationTime} min
                </span>
              </div>
              <h2 id="modal-title" className="text-xl sm:text-2xl font-display font-semibold text-neutral-900 leading-snug">
                {item.name}
              </h2>
              <p id="modal-desc" className="mt-2 text-sm text-neutral-600 leading-relaxed">
                {item.description}
              </p>
            </div>

            {/* Spice level */}
            <div>
              <h3 className="text-sm font-semibold text-neutral-800 mb-3">Spice Level</h3>
              <div className="grid grid-cols-4 gap-2">
                {SPICE_LEVELS.map((level) => (
                  <button
                    key={level.value}
                    onClick={() => setSpiceLevel(level.value)}
                    aria-pressed={spiceLevel === level.value}
                    className={cn(
                      'flex flex-col items-center gap-1 py-2.5 px-1 rounded-xl border-2 text-xs font-medium transition-all',
                      spiceLevel === level.value
                        ? 'border-amber-500 bg-amber-50 text-amber-800'
                        : 'border-neutral-200 text-neutral-600 hover:border-neutral-300'
                    )}
                  >
                    <span className="text-lg" aria-hidden="true">{level.emoji}</span>
                    <span>{level.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Add-ons */}
            <div>
              <h3 className="text-sm font-semibold text-neutral-800 mb-3">Add-ons <span className="font-normal text-neutral-400">(optional)</span></h3>
              <div className="space-y-2">
                {ADD_ONS.map((addOn) => {
                  const checked = !!selectedAddOns.find((a) => a.id === addOn.id);
                  return (
                    <label
                      key={addOn.id}
                      className={cn(
                        'flex items-center justify-between p-3 rounded-xl border cursor-pointer transition-colors',
                        checked
                          ? 'border-amber-400 bg-amber-50'
                          : 'border-neutral-200 hover:border-neutral-300 bg-white'
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <div className={cn(
                          'w-5 h-5 rounded flex items-center justify-center border-2 transition-colors shrink-0',
                          checked ? 'border-amber-500 bg-amber-500' : 'border-neutral-300'
                        )}>
                          {checked && (
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-3 w-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3} aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                          )}
                        </div>
                        <span className="text-sm text-neutral-700">{addOn.label}</span>
                      </div>
                      <span className="text-sm font-medium text-neutral-700">+{formatPrice(addOn.price)}</span>
                      <input
                        type="checkbox"
                        className="sr-only"
                        checked={checked}
                        onChange={() => toggleAddOn(addOn)}
                        aria-label={addOn.label}
                      />
                    </label>
                  );
                })}
              </div>
            </div>

            {/* Special instructions */}
            <div>
              <label htmlFor="instructions" className="block text-sm font-semibold text-neutral-800 mb-2">
                Special Instructions <span className="font-normal text-neutral-400">(optional)</span>
              </label>
              <textarea
                id="instructions"
                rows={2}
                value={instructions}
                onChange={(e) => setInstructions(e.target.value)}
                placeholder="Allergies, preferences, or anything else we should know…"
                className="w-full text-sm px-3 py-2.5 rounded-xl border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent resize-none text-neutral-700 placeholder:text-neutral-400"
              />
            </div>
          </div>
        </div>

        {/* Sticky footer — quantity + add to cart */}
        <div className="shrink-0 border-t border-neutral-200 px-5 py-4 sm:px-6 bg-white flex items-center gap-4">
          {/* Qty picker */}
          <div className="flex items-center border border-neutral-200 rounded-xl overflow-hidden">
            <button
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              className="w-11 h-11 flex items-center justify-center text-neutral-600 hover:bg-neutral-100 active:bg-neutral-200 transition-colors"
              aria-label="Decrease quantity"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M20 12H4" /></svg>
            </button>
            <span className="w-10 text-center text-sm font-semibold text-neutral-900">{quantity}</span>
            <button
              onClick={() => setQuantity((q) => Math.min(10, q + 1))}
              className="w-11 h-11 flex items-center justify-center text-neutral-600 hover:bg-neutral-100 active:bg-neutral-200 transition-colors"
              aria-label="Increase quantity"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" /></svg>
            </button>
          </div>

          {/* Add to cart button */}
          <button
            onClick={handleAddToCart}
            disabled={added}
            className={cn(
              'flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-sm transition-all duration-200',
              added
                ? 'bg-green-500 text-white scale-95'
                : 'bg-amber-600 hover:bg-amber-700 active:scale-95 text-white'
            )}
          >
            {added ? (
              <>
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5} aria-hidden="true"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                Added!
              </>
            ) : (
              <>
                Add to Cart · {formatPrice(lineTotal)}
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
