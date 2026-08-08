# Design System Documentation

## Overview
This design system is crafted specifically for a cloud kitchen brand, prioritizing appetite appeal, trust, and mobile-first ordering experience.

---

## Color Palette

### Primary - Warm Amber
Appetite-stimulating, premium feel. Used for primary actions and brand elements.
- **50**: `#fffbeb` - Lightest tint for backgrounds
- **100**: `#fef3c7`
- **200**: `#fde68a`
- **300**: `#fcd34d`
- **400**: `#fbbf24`
- **500**: `#f59e0b` - Base primary
- **600**: `#d97706` - Primary buttons, links (main usage)
- **700**: `#b45309` - Hover states
- **800**: `#92400e`
- **900**: `#78350f` - Darkest shade

### Secondary - Deep Terracotta
Earthy, warm, trustworthy. Used for secondary actions and accents.
- **600**: `#dc2626` - Main secondary usage
- **700**: `#b91c1c` - Secondary hover states

### Neutral - Warm Grays
Subtle warmth maintains the food-appropriate atmosphere.
- **50**: `#fafaf9` - Page backgrounds
- **900**: `#1c1917` - Primary text
- **600**: `#57534e` - Secondary text

### Accent - Fresh Green
Signals freshness, health, and availability.
- **500**: `#22c55e` - Success states, "fresh" indicators
- **600**: `#16a34a` - Hover states

### Semantic Colors
- **Success**: `#22c55e` (Green)
- **Warning**: `#f59e0b` (Amber)
- **Error**: `#dc2626` (Red)

---

## Typography

### Font Families
- **Display (Headings)**: Playfair Display - Premium serif for elegance
- **Sans (Body)**: Inter - Modern, highly readable for all screen sizes

### Type Scale
Responsive by default with mobile-first breakpoints.

```css
h1: 2.25rem (36px) → 3rem (48px) → 3.75rem (60px)
h2: 1.875rem (30px) → 2.25rem (36px) → 3rem (48px)
h3: 1.5rem (24px) → 1.875rem (30px) → 2.25rem (36px)
h4: 1.25rem (20px) → 1.5rem (24px)
h5: 1.125rem (18px) → 1.25rem (20px)
h6: 1rem (16px) → 1.125rem (18px)
body: 1rem (16px)
```

### Font Weights
- Regular: 400
- Medium: 500
- Semibold: 600
- Bold: 700

---

## Spacing Scale
Based on 8px grid for visual consistency.

| Token | Value | Usage |
|-------|-------|-------|
| xs | 4px | Tight spacing, icons |
| sm | 8px | Component padding |
| md | 16px | Default spacing |
| lg | 24px | Section spacing |
| xl | 32px | Large gaps |
| 2xl | 48px | Section dividers |
| 3xl | 64px | Hero spacing |
| 4xl | 96px | Major sections |

---

## Border Radius

| Token | Value | Usage |
|-------|-------|-------|
| sm | 6px | Small elements, tags |
| md | 8px | Buttons, inputs |
| lg | 12px | Cards |
| xl | 16px | Large cards, modals |
| full | 9999px | Pills, avatars |

---

## Shadows
Subtle elevation for depth without harshness.

```css
sm: 0 1px 2px 0 rgb(0 0 0 / 0.05)
md: 0 4px 6px -1px rgb(0 0 0 / 0.1)
lg: 0 10px 15px -3px rgb(0 0 0 / 0.1)
xl: 0 20px 25px -5px rgb(0 0 0 / 0.1)
```

---

## Components

### Buttons

**Primary Button** - Main CTAs (Order Now, Add to Cart)
```tsx
<button className="btn btn-primary">Order Now</button>
```

**Secondary Button** - Secondary actions
```tsx
<button className="btn btn-secondary">Learn More</button>
```

**Outline Button** - Tertiary actions
```tsx
<button className="btn btn-outline">View Details</button>
```

**Sizes**
- Small: `btn-sm` (padding: 8px 16px)
- Medium: `btn-md` (padding: 12px 24px) - default
- Large: `btn-lg` (padding: 16px 32px)

### Cards

Standard card for menu items, content blocks.
```tsx
<div className="card">
  <img src="..." alt="..." />
  <div className="p-6">
    <h3>Card Title</h3>
    <p>Card description...</p>
  </div>
</div>
```

**Hover Effect**: Add `hover:scale-105` for interactive cards.

### Container
Centered content container with responsive padding.
```tsx
<div className="container-custom">
  {/* Content */}
</div>
```

---

## Responsive Breakpoints

Mobile-first approach matching Tailwind defaults:

- **sm**: 640px (Small tablets)
- **md**: 768px (Tablets)
- **lg**: 1024px (Small desktops)
- **xl**: 1280px (Large desktops)
- **2xl**: 1536px (Extra large screens)

---

## Transitions

```css
fast: 150ms ease-in-out (hover states)
base: 200ms ease-in-out (default)
slow: 300ms ease-in-out (complex animations)
```

---

## Usage Guidelines

### Color Usage
- Use primary colors for food-related CTAs (ordering, adding to cart)
- Use secondary for navigation, less critical actions
- Neutral grays for text hierarchy
- Accent green sparingly for "fresh" or "available" indicators

### Typography Usage
- Display font (Playfair) for all headings, brand name
- Sans font (Inter) for body text, buttons, navigation
- Maintain minimum 16px font size for body text (accessibility)

### Spacing Usage
- Use consistent spacing from the scale
- Mobile: tighter spacing (sm, md, lg)
- Desktop: more generous spacing (lg, xl, 2xl)

### Mobile-First Design
- Start with mobile layout (320px+)
- Enhance progressively for larger screens
- Touch targets minimum 44x44px
- Thumb-friendly navigation at bottom on mobile

---

## Accessibility

- Color contrast ratios meet WCAG AA standards (minimum 4.5:1)
- Focus states visible on all interactive elements
- Semantic HTML structure
- Alt text for all images
- Responsive text sizing (rem units)
- Keyboard navigation support

---

## Brand Personality

**Warm** - Inviting color palette, friendly copy
**Premium** - Serif headlines, quality imagery, ample whitespace  
**Trustworthy** - Professional design, clear information hierarchy  
**Appetite-Driven** - Food-forward imagery, warm tones that stimulate hunger
