'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useCart } from '@/lib/cart-context';
import { useOrder, CheckoutFormData, PaymentMethod, generateOrderId } from '@/lib/order-context';
import { formatPrice, cn, isValidEmail } from '@/lib/utils';
import { DELIVERY_CONFIG } from '@/lib/constants';

// ─── Types ────────────────────────────────────────────────────────────────────

type FormErrors = Partial<Record<keyof CheckoutFormData, string>>;

// ─── Helpers ─────────────────────────────────────────────────────────────────

const INITIAL_FORM: CheckoutFormData = {
  firstName: '', lastName: '', email: '', phone: '',
  addressLine1: '', addressLine2: '', city: 'Kolkata', state: 'West Bengal', pincode: '',
  deliveryInstructions: '',
  paymentMethod: 'card',
  cardNumber: '', cardExpiry: '', cardCvv: '', cardName: '',
  upiId: '',
  orderNotes: '',
};

function validate(form: CheckoutFormData): FormErrors {
  const e: FormErrors = {};
  if (!form.firstName.trim()) e.firstName = 'Required';
  if (!form.lastName.trim()) e.lastName = 'Required';
  if (!form.email.trim() || !isValidEmail(form.email)) e.email = 'Valid email required';
  if (!form.phone.trim() || form.phone.replace(/\D/g, '').length < 10) e.phone = 'Valid 10-digit number required';
  if (!form.addressLine1.trim()) e.addressLine1 = 'Required';
  if (!form.city.trim()) e.city = 'Required';
  if (!form.pincode.trim() || form.pincode.replace(/\D/g, '').length !== 6) e.pincode = 'Valid 6-digit PIN required';
  if (form.paymentMethod === 'card') {
    if (form.cardNumber.replace(/\s/g, '').length < 16) e.cardNumber = 'Valid card number required';
    if (!form.cardExpiry.match(/^\d{2}\/\d{2}$/)) e.cardExpiry = 'MM/YY format';
    if (form.cardCvv.length < 3) e.cardCvv = 'Required';
    if (!form.cardName.trim()) e.cardName = 'Name on card required';
  }
  if (form.paymentMethod === 'upi') {
    if (!form.upiId.trim() || !form.upiId.includes('@')) e.upiId = 'Valid UPI ID required (e.g. name@upi)';
  }
  return e;
}

function formatCardNumber(raw: string) {
  return raw.replace(/\D/g, '').slice(0, 16).replace(/(.{4})/g, '$1 ').trim();
}

function formatExpiry(raw: string) {
  const digits = raw.replace(/\D/g, '').slice(0, 4);
  return digits.length >= 3 ? `${digits.slice(0, 2)}/${digits.slice(2)}` : digits;
}

// ─── Reusable field components ────────────────────────────────────────────────

function Field({
  label, error, required, children,
}: { label: string; error?: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-sm font-medium text-neutral-700 mb-1.5">
        {label}{required && <span className="text-red-500 ml-0.5">*</span>}
      </label>
      {children}
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
}

function Input({
  error, className, ...props
}: React.InputHTMLAttributes<HTMLInputElement> & { error?: string }) {
  return (
    <input
      {...props}
      className={cn(
        'w-full px-3.5 py-3 rounded-xl border text-sm text-neutral-900 placeholder:text-neutral-400 transition-colors',
        'focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent',
        error ? 'border-red-400 bg-red-50' : 'border-neutral-200 bg-white hover:border-neutral-300',
        className,
      )}
    />
  );
}

function SectionHeading({ step, title }: { step: number; title: string }) {
  return (
    <div className="flex items-center gap-3 mb-5">
      <div className="w-7 h-7 rounded-full bg-amber-600 text-white text-sm font-bold flex items-center justify-center shrink-0">
        {step}
      </div>
      <h2 className="font-display font-semibold text-lg text-neutral-900">{title}</h2>
    </div>
  );
}

// ─── Payment method selector ─────────────────────────────────────────────────

const PAYMENT_OPTIONS: { value: PaymentMethod; label: string; sub: string; icon: React.ReactNode }[] = [
  {
    value: 'card',
    label: 'Credit / Debit Card',
    sub: 'Visa, Mastercard, RuPay',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
      </svg>
    ),
  },
  {
    value: 'upi',
    label: 'UPI',
    sub: 'GPay, PhonePe, Paytm, BHIM',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
      </svg>
    ),
  },
  {
    value: 'cod',
    label: 'Cash on Delivery',
    sub: 'Pay when your order arrives',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.8} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
      </svg>
    ),
  },
];

function PaymentSelector({
  value, onChange,
}: { value: PaymentMethod; onChange: (v: PaymentMethod) => void }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
      {PAYMENT_OPTIONS.map((opt) => (
        <button
          key={opt.value}
          type="button"
          onClick={() => onChange(opt.value)}
          className={cn(
            'flex items-center gap-3 p-4 rounded-xl border-2 text-left transition-all',
            value === opt.value
              ? 'border-amber-500 bg-amber-50'
              : 'border-neutral-200 bg-white hover:border-neutral-300',
          )}
        >
          <div className={cn('shrink-0', value === opt.value ? 'text-amber-600' : 'text-neutral-400')}>
            {opt.icon}
          </div>
          <div>
            <p className={cn('text-sm font-semibold leading-tight', value === opt.value ? 'text-amber-800' : 'text-neutral-700')}>
              {opt.label}
            </p>
            <p className="text-xs text-neutral-500 mt-0.5">{opt.sub}</p>
          </div>
        </button>
      ))}
    </div>
  );
}

// ─── Main Component ──────────────────────────────────────────────────────────

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotal, clearCart } = useCart();
  const { placeOrder } = useOrder();

  const [form, setForm] = useState<CheckoutFormData>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);

  const deliveryFee = subtotal >= DELIVERY_CONFIG.freeDeliveryThreshold ? 0 : DELIVERY_CONFIG.deliveryFee;
  const tax = Math.round(subtotal * DELIVERY_CONFIG.taxRate);
  const total = subtotal + deliveryFee + tax;

  const u = (key: keyof CheckoutFormData, value: string) => setForm((f) => ({ ...f, [key]: value }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      const firstError = document.querySelector('[aria-invalid="true"]') as HTMLElement;
      firstError?.focus();
      return;
    }

    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 1200)); // Simulate processing

    const orderId = generateOrderId();
    const now = new Date();
    const estimatedArrival = new Date(now.getTime() + (DELIVERY_CONFIG.estimatedPrepTime + DELIVERY_CONFIG.estimatedDeliveryTime) * 60000);

    placeOrder({
      id: orderId,
      items,
      subtotal,
      deliveryFee,
      tax,
      total,
      status: 'placed',
      placedAt: now.toISOString(),
      estimatedDeliveryAt: estimatedArrival.toISOString(),
      form,
    });

    clearCart();
    router.push(`/order-confirmation/${orderId}`);
  };

  if (items.length === 0) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <div className="text-center max-w-sm px-6">
          <div className="w-20 h-20 rounded-full bg-neutral-100 flex items-center justify-center mx-auto mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-neutral-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
          </div>
          <h2 className="font-display text-xl font-semibold text-neutral-900 mb-2">Cart is empty</h2>
          <p className="text-sm text-neutral-500 mb-6">Add items to your cart before checking out.</p>
          <Link href="/menu" className="inline-flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white font-semibold px-6 py-2.5 rounded-lg transition-colors">
            Browse Menu
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-neutral-50 pb-12">
      <div className="bg-white border-b border-neutral-200">
        <div className="container-custom py-6">
          <h1 className="text-2xl sm:text-3xl font-display font-semibold text-neutral-900">Checkout</h1>
          <p className="text-sm text-neutral-500 mt-0.5">Almost there! Complete your order details.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="container-custom py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: Form */}
          <div className="lg:col-span-2 space-y-7">

            {/* Contact Info */}
            <section className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-6">
              <SectionHeading step={1} title="Contact Information" />
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <Field label="First Name" error={errors.firstName} required>
                  <Input value={form.firstName} onChange={(e) => u('firstName', e.target.value)} error={errors.firstName} placeholder="Arjun" aria-invalid={!!errors.firstName} />
                </Field>
                <Field label="Last Name" error={errors.lastName} required>
                  <Input value={form.lastName} onChange={(e) => u('lastName', e.target.value)} error={errors.lastName} placeholder="Sharma" aria-invalid={!!errors.lastName} />
                </Field>
                <Field label="Email" error={errors.email} required>
                  <Input type="email" value={form.email} onChange={(e) => u('email', e.target.value)} error={errors.email} placeholder="arjun@example.com" aria-invalid={!!errors.email} />
                </Field>
                <Field label="Phone" error={errors.phone} required>
                  <Input type="tel" value={form.phone} onChange={(e) => u('phone', e.target.value)} error={errors.phone} placeholder="9876543210" aria-invalid={!!errors.phone} />
                </Field>
              </div>
            </section>

            {/* Delivery Address */}
            <section className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-6">
              <SectionHeading step={2} title="Delivery Address" />
              <div className="space-y-4">
                <Field label="Street Address" error={errors.addressLine1} required>
                  <Input value={form.addressLine1} onChange={(e) => u('addressLine1', e.target.value)} error={errors.addressLine1} placeholder="123 Hill Road" aria-invalid={!!errors.addressLine1} />
                </Field>
                <Field label="Apartment, Suite, etc.">
                  <Input value={form.addressLine2} onChange={(e) => u('addressLine2', e.target.value)} placeholder="Apt 4B (optional)" />
                </Field>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <Field label="City" error={errors.city} required>
                    <Input value={form.city} onChange={(e) => u('city', e.target.value)} error={errors.city} placeholder="Kolkata" aria-invalid={!!errors.city} />
                  </Field>
                  <Field label="State" required>
                    <Input value={form.state} onChange={(e) => u('state', e.target.value)} placeholder="West Bengal" />
                  </Field>
                  <Field label="PIN Code" error={errors.pincode} required>
                    <Input value={form.pincode} onChange={(e) => u('pincode', e.target.value.replace(/\D/g, '').slice(0, 6))} error={errors.pincode} placeholder="400050" aria-invalid={!!errors.pincode} />
                  </Field>
                </div>
                <Field label="Delivery Instructions">
                  <textarea value={form.deliveryInstructions} onChange={(e) => u('deliveryInstructions', e.target.value)} placeholder="E.g., Ring the bell twice, leave with security..." rows={2} className="w-full px-3.5 py-3 rounded-xl border border-neutral-200 bg-white hover:border-neutral-300 text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent resize-none" />
                </Field>
              </div>
            </section>

            {/* Payment */}
            <section className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-6">
              <SectionHeading step={3} title="Payment Method" />
              <PaymentSelector value={form.paymentMethod} onChange={(v) => { u('paymentMethod', v); setErrors({}); }} />

              {/* Card fields */}
              {form.paymentMethod === 'card' && (
                <div className="mt-5 space-y-4 p-4 bg-neutral-50 rounded-xl border border-neutral-200">
                  <p className="text-xs font-medium text-neutral-500 uppercase tracking-wider">Card Details (demo — not stored)</p>
                  <Field label="Card Number" error={errors.cardNumber} required>
                    <Input value={form.cardNumber} onChange={(e) => u('cardNumber', formatCardNumber(e.target.value))} error={errors.cardNumber} placeholder="4242 4242 4242 4242" aria-invalid={!!errors.cardNumber} inputMode="numeric" autoComplete="cc-number" />
                  </Field>
                  <div className="grid grid-cols-2 gap-4">
                    <Field label="Expiry" error={errors.cardExpiry} required>
                      <Input value={form.cardExpiry} onChange={(e) => u('cardExpiry', formatExpiry(e.target.value))} error={errors.cardExpiry} placeholder="MM/YY" aria-invalid={!!errors.cardExpiry} inputMode="numeric" autoComplete="cc-exp" />
                    </Field>
                    <Field label="CVV" error={errors.cardCvv} required>
                      <Input value={form.cardCvv} onChange={(e) => u('cardCvv', e.target.value.replace(/\D/g, '').slice(0, 4))} error={errors.cardCvv} placeholder="123" type="password" aria-invalid={!!errors.cardCvv} inputMode="numeric" autoComplete="cc-csc" />
                    </Field>
                  </div>
                  <Field label="Name on Card" error={errors.cardName} required>
                    <Input value={form.cardName} onChange={(e) => u('cardName', e.target.value)} error={errors.cardName} placeholder="Arjun Sharma" aria-invalid={!!errors.cardName} autoComplete="cc-name" />
                  </Field>
                </div>
              )}

              {/* UPI field */}
              {form.paymentMethod === 'upi' && (
                <div className="mt-5 p-4 bg-neutral-50 rounded-xl border border-neutral-200">
                  <p className="text-xs font-medium text-neutral-500 uppercase tracking-wider mb-4">UPI Details (demo — not stored)</p>
                  <Field label="UPI ID" error={errors.upiId} required>
                    <Input value={form.upiId} onChange={(e) => u('upiId', e.target.value)} error={errors.upiId} placeholder="name@okaxis" aria-invalid={!!errors.upiId} />
                  </Field>
                </div>
              )}

              {/* COD notice */}
              {form.paymentMethod === 'cod' && (
                <div className="mt-5 p-4 bg-amber-50 border border-amber-200 rounded-xl text-sm text-amber-800">
                  💵 Please keep the exact amount ready: <strong>{formatPrice(total)}</strong>
                </div>
              )}
            </section>

            {/* Order notes */}
            <section className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-6">
              <SectionHeading step={4} title="Order Notes" />
              <Field label="Anything else we should know?">
                <textarea value={form.orderNotes} onChange={(e) => u('orderNotes', e.target.value)} placeholder="E.g., send extra napkins, birthday order..." rows={3} className="w-full px-3.5 py-3 rounded-xl border border-neutral-200 bg-white hover:border-neutral-300 text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-2 focus:ring-amber-400 focus:border-transparent resize-none" />
              </Field>
            </section>
          </div>

          {/* Right: Order summary */}
          <aside className="lg:col-span-1 space-y-4 lg:sticky lg:top-24">
            <div className="bg-white rounded-2xl border border-neutral-200 shadow-sm p-6">
              <h2 className="font-display font-semibold text-lg text-neutral-900 mb-5">
                Order Summary
              </h2>
              <div className="space-y-3 text-sm pb-4 border-b border-neutral-100">
                {items.map((item) => {
                  const addOnTotal = item.addOns.reduce((s, a) => s + a.price, 0);
                  return (
                    <div key={item.menuItem.id} className="flex justify-between gap-3">
                      <span className="text-neutral-600 leading-snug truncate">
                        {item.menuItem.name}
                        {item.quantity > 1 && <span className="text-neutral-400"> ×{item.quantity}</span>}
                      </span>
                      <span className="font-medium text-neutral-900 tabular-nums shrink-0">
                        {formatPrice((item.menuItem.price + addOnTotal) * item.quantity)}
                      </span>
                    </div>
                  );
                })}
              </div>
              <div className="py-4 space-y-2 text-sm border-b border-neutral-100">
                <div className="flex justify-between">
                  <span className="text-neutral-500">Subtotal</span>
                  <span className="tabular-nums">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-500">Delivery</span>
                  {deliveryFee === 0 ? <span className="text-green-600 font-semibold">Free</span> : <span className="tabular-nums">{formatPrice(deliveryFee)}</span>}
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-500">Tax (8%)</span>
                  <span className="tabular-nums">{formatPrice(tax)}</span>
                </div>
              </div>
              <div className="flex justify-between items-center pt-4 font-bold text-neutral-900">
                <span className="text-base">Total</span>
                <span className="text-xl tabular-nums">{formatPrice(total)}</span>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="mt-6 w-full flex items-center justify-center gap-2 bg-amber-600 hover:bg-amber-700 active:scale-95 disabled:opacity-60 disabled:cursor-wait text-white font-semibold py-3.5 rounded-xl transition-all text-base"
              >
                {submitting ? (
                  <>
                    <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" aria-hidden="true">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
                    </svg>
                    Placing Order…
                  </>
                ) : (
                  <>
                    Place Order · {formatPrice(total)}
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </>
                )}
              </button>
              <p className="mt-3 text-center text-xs text-neutral-400">
                By placing your order you agree to our{' '}
                <a href="#" className="underline hover:text-neutral-600">Terms of Service</a>
              </p>
            </div>

            <Link href="/cart" className="flex items-center justify-center gap-1.5 text-sm text-neutral-500 hover:text-neutral-700 font-medium py-2 transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M11 17l-5-5m0 0l5-5m-5 5h12" />
              </svg>
              Back to Cart
            </Link>
          </aside>
        </div>
      </form>
    </div>
  );
}
