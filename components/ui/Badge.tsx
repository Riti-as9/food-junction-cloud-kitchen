import React from 'react';
import { cn } from '@/lib/utils';
import { DietaryTag } from '@/types';

const dietaryConfig: Record<DietaryTag, { label: string; icon: string; className: string }> = {
  vegetarian: { label: 'Veg', icon: '🥬', className: 'bg-green-50 text-green-700 border-green-200' },
  vegan: { label: 'Vegan', icon: '🌱', className: 'bg-green-50 text-green-800 border-green-200' },
  'gluten-free': { label: 'GF', icon: '🌾', className: 'bg-amber-50 text-amber-700 border-amber-200' },
  'dairy-free': { label: 'DF', icon: '🥛', className: 'bg-blue-50 text-blue-700 border-blue-200' },
  'nut-free': { label: 'Nut-free', icon: '🥜', className: 'bg-orange-50 text-orange-700 border-orange-200' },
  spicy: { label: 'Spicy', icon: '🌶️', className: 'bg-red-50 text-red-700 border-red-200' },
};

interface DietaryBadgeProps {
  tag: DietaryTag;
  showLabel?: boolean;
  className?: string;
}

export function DietaryBadge({ tag, showLabel = false, className }: DietaryBadgeProps) {
  const config = dietaryConfig[tag];
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full border',
        config.className,
        className
      )}
    >
      <span>{config.icon}</span>
      {showLabel && <span>{config.label}</span>}
    </span>
  );
}

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'primary' | 'success' | 'warning';
  className?: string;
}

export default function Badge({ children, variant = 'default', className }: BadgeProps) {
  const variants = {
    default: 'bg-neutral-100 text-neutral-700 border-neutral-200',
    primary: 'bg-amber-100 text-amber-800 border-amber-200',
    success: 'bg-green-100 text-green-800 border-green-200',
    warning: 'bg-red-100 text-red-800 border-red-200',
  };
  return (
    <span
      className={cn(
        'inline-flex items-center text-xs font-medium px-2.5 py-0.5 rounded-full border',
        variants[variant],
        className
      )}
    >
      {children}
    </span>
  );
}
