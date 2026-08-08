import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * Utility function to merge Tailwind CSS classes
 * Combines clsx for conditional classes and tailwind-merge for deduplication
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Format price in Indian Rupees (₹)
 * Input: paise (integer). ₹199 = 19900 paise.
 */
export function formatPrice(paise: number): string {
  const rupees = paise / 100;
  // Use compact notation — ₹1,299 not ₹1,299.00
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(rupees);
}

/**
 * Format time estimate (e.g., "30-40 min")
 */
export function formatTimeEstimate(minutes: number): string {
  const min = minutes;
  const max = minutes + 10;
  return `${min}-${max} min`;
}

/**
 * Calculate estimated delivery time
 */
export function calculateDeliveryTime(preparationTime: number): Date {
  const now = new Date();
  const deliveryMinutes = preparationTime + 20; // Add 20 min for delivery
  return new Date(now.getTime() + deliveryMinutes * 60000);
}

/**
 * Validate email format
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

/**
 * Validate phone format (US)
 */
export function isValidPhone(phone: string): boolean {
  const phoneRegex = /^\(?([0-9]{3})\)?[-. ]?([0-9]{3})[-. ]?([0-9]{4})$/;
  return phoneRegex.test(phone);
}

/**
 * Format phone number to standard format
 */
export function formatPhone(phone: string): string {
  const cleaned = phone.replace(/\D/g, '');
  const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);
  if (match) {
    return `(${match[1]}) ${match[2]}-${match[3]}`;
  }
  return phone;
}
