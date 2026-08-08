# Food Junction — Cloud Kitchen Website

A production-quality, customer-facing food ordering website for a single-brand cloud kitchen. Built as an internship deliverable demonstrating AI-assisted full-stack front-end development.

---

## Live Demo

```
npm run dev   →   http://localhost:3000
```

---

## Tech Stack

| Layer | Technology | Why |
|---|---|---|
| Framework | **Next.js 16 (App Router)** | SSR/SSG for fast initial loads, file-based routing, built-in image optimisation |
| Language | **TypeScript** | Type safety across the full codebase; explicit prop interfaces prevent runtime bugs |
| Styling | **Tailwind CSS v4** | Utility-first with a custom design token layer; no runtime CSS-in-JS overhead |
| State | **React Context + useReducer** | Cart and order state with localStorage persistence; no external library needed at this scale |
| Fonts | **next/font (Google Fonts)** | Zero-layout-shift font loading; Playfair Display for headings, Inter for body |
| Images | **next/image** | Automatic WebP/AVIF conversion, responsive `sizes`, lazy loading, no CLS |
| Linting | **ESLint (eslint-config-next)** | Next.js recommended rules enforced at build time |

---

## Project Structure

```
cloud-kitchen/
├── app/                          # Next.js App Router — each folder is a route
│   ├── layout.tsx               # Root layout: fonts, providers, Header, Footer, FloatingCartBar
│   ├── globals.css              # Design tokens (CSS vars), base styles, focus-visible ring, skeleton shimmer
│   ├── page.tsx                 # Home page (/, SSG)
│   ├── not-found.tsx            # Custom 404 page
│   ├── error.tsx                # Root error boundary
│   ├── menu/
│   │   ├── page.tsx             # Menu page — filters, search, dish grid, item detail modal
│   │   ├── loading.tsx          # Skeleton screen shown during navigation
│   │   └── error.tsx            # Menu-specific error state
│   ├── cart/
│   │   ├── page.tsx             # Cart — line items, qty controls, order summary, checkout CTA
│   │   ├── loading.tsx
│   │   └── error.tsx
│   ├── checkout/
│   │   ├── page.tsx             # Checkout — contact, address, payment (mock), order notes
│   │   └── loading.tsx
│   ├── order-confirmation/
│   │   └── [orderId]/
│   │       └── page.tsx         # Confirmation — animated status stepper, order recap
│   ├── about/page.tsx           # Brand story, timeline, team
│   ├── contact/page.tsx         # Contact form, hours, location card
│   ├── faq/page.tsx             # Accordion FAQ — delivery, ordering, food, packaging
│   └── reviews/page.tsx         # Rating breakdown, verified review grid
│
├── components/
│   ├── layout/
│   │   ├── Header.tsx           # Sticky header, scroll shadow, mobile drawer, active link
│   │   └── Footer.tsx           # 4-column footer with nav, contact, social links
│   ├── menu/
│   │   ├── MenuItemCard.tsx     # Dish card with next/image, dietary badges, add button
│   │   └── ItemDetailModal.tsx  # Full-screen modal — spice level, add-ons, qty, focus trap
│   └── ui/
│       ├── Badge.tsx            # DietaryBadge + generic Badge variants
│       ├── Button.tsx           # Button with primary/secondary/outline variants
│       ├── Card.tsx             # Composable Card family
│       ├── CartButton.tsx       # Header cart icon with live item count badge
│       └── FloatingCartBar.tsx  # Sticky bottom bar — avatar stack, subtotal, View Cart CTA
│
├── lib/
│   ├── cart-context.tsx         # CartProvider, useCart, CartLineItem type, localStorage sync
│   ├── order-context.tsx        # OrderProvider, useOrder, PlacedOrder type, localStorage sync
│   ├── menu-data.ts             # 20 menu items across 5 categories with Unsplash images
│   ├── constants.ts             # DELIVERY_CONFIG, BRAND_NAME, ROUTES
│   └── utils.ts                 # formatPrice, cn, isValidEmail, formatTimeEstimate
│
├── types/
│   └── index.ts                 # MenuItem, MenuCategory, DietaryTag, CartItem, Order types
│
├── next.config.ts               # next/image remote patterns for images.unsplash.com
└── tailwind.config.ts           # Extended theme: custom colour palette, font families, spacing
```

---

## Design System

The design system lives in two places — `globals.css` (CSS variables, base styles) and `tailwind.config.ts` (extended theme).

### Colour Palette

| Token | Hex | Usage |
|---|---|---|
| `primary-600` | `#d97706` | Primary CTAs, active states, brand amber |
| `primary-700` | `#b45309` | Hover states |
| `secondary-600` | `#dc2626` | Secondary actions, alerts |
| `neutral-900` | `#1c1917` | Primary text |
| `neutral-50` | `#fafaf9` | Page backgrounds (warm, not cold white) |
| `accent-500` | `#22c55e` | Freshness/availability indicators |

All text/background pairs meet WCAG AA contrast (4.5:1 minimum).

### Typography

- **Headings**: Playfair Display (serif) — premium, editorial, appetite-appropriate
- **Body / UI**: Inter (sans-serif) — highly legible at small sizes on mobile

### Spacing

8 px base grid: `xs=4px`, `sm=8px`, `md=16px`, `lg=24px`, `xl=32px`, `2xl=48px`, `3xl=64px`

---

## Pages

| Route | Type | Description |
|---|---|---|
| `/` | SSG | Home — hero, trust bar, featured dishes, brand story, delivery info, testimonials |
| `/menu` | Client | Menu — search, category filters, dietary filters, price sort, item detail modal |
| `/cart` | Client | Cart — line items, qty controls, free-delivery progress, order summary |
| `/checkout` | Client | Checkout — contact, address, Card/UPI/COD payment selector (UI only), order notes |
| `/order-confirmation/[id]` | SSR | Confirmation — live status stepper with auto-advance for demo |
| `/about` | SSG | Our story, values, 5-year timeline, team |
| `/contact` | Client | Contact form with validation, hours, location card |
| `/faq` | Client | Accordion FAQ — 20 questions across 4 sections |
| `/reviews` | SSG | Rating breakdown chart, 9 verified review cards |
| `404` (not-found.tsx) | SSG | Custom 404 — on-brand, with quick-link grid |

---

## Key Features

### Ordering Flow
1. **Browse** — filter/search 20 dishes across 5 categories
2. **Customise** — spice level, add-ons, special instructions per item
3. **Cart** — live subtotal, free delivery progress bar, minimum order guard
4. **Checkout** — validated form, three payment methods (mock), 1.2 s simulated processing
5. **Confirmation** — order ID, status stepper that auto-advances through 5 states

### State Persistence

Cart and order history are stored in `localStorage` under `foodJunction_cart` and `foodJunction_orders`. This survives page refresh and tab switches without requiring a backend. The tradeoff vs server-side state is that it doesn't sync across devices — acceptable for this MVP scope.

### Accessibility
- Skip-to-main-content link (visible on keyboard focus)
- Global `:focus-visible` ring in brand amber
- `aria-pressed` on all toggle buttons (category tabs, dietary filters, spice levels)
- `aria-modal`, `aria-labelledby`, `aria-describedby` on item detail dialog
- Full keyboard focus trap inside the modal (Tab cycles, Escape closes)
- First focus moves to close button on modal open
- `prefers-reduced-motion` disables all animations
- iOS safe-area-inset padding on floating cart bar

### Performance
- `next/image` with `fill` + `sizes` on all images — automatic WebP/AVIF, no CLS
- Hero image uses `priority` prop (LCP element)
- Menu item images use `loading="lazy"`
- Google Fonts loaded via `next/font` — zero render-blocking, no layout shift
- Route-level `loading.tsx` skeleton screens for /menu, /cart, /checkout

---

## Running the Project

### Prerequisites

- Node.js 18+
- npm 9+

### Install & Run

```bash
# Clone or unzip the project
cd cloud-kitchen

# Install dependencies
npm install

# Start development server
npm run dev
# → http://localhost:3000
```

### Build for Production

```bash
npm run build   # Compile and optimise
npm start       # Serve production build
```

### Lint

```bash
npm run lint
```

---

## Environment Notes

- **No `.env` file required** — there are no API keys or secrets. The payment flow is entirely mock UI with no real gateway calls.
- **Images** come from Unsplash CDN via `next/image`. The `next.config.ts` remote pattern allows `images.unsplash.com`.
- **Backend** — there is no backend. Cart and order state live in `localStorage`. A real production app would replace the context providers with API calls to a database.

---

## What Would Come Next (Production Roadmap)

| Feature | Notes |
|---|---|
| Authentication | Next-Auth or Clerk for customer accounts, order history |
| Real payment | Razorpay or Stripe integration — swap the mock submit handler |
| Backend API | Node/Express or Next.js Route Handlers + PostgreSQL/Supabase |
| Real-time order tracking | WebSockets or Supabase Realtime on the confirmation page |
| Push notifications | Web Push API for order status updates |
| Admin dashboard | Order management, menu CRUD, analytics |
| Scheduled delivery | Date/time picker at checkout |
| SEO metadata | Per-page `generateMetadata()` with OG images |

---

## Things That Need Manual Attention

The following items require human testing that automated tools cannot fully cover:

1. **Screen reader testing** — NVDA/VoiceOver run-through of the full ordering flow (add item → checkout → confirmation)
2. **Payment accessibility** — card number input with autocomplete `cc-number`, expiry with `cc-exp`, CVV with `cc-csc`
3. **Real WCAG audit** — automated checks catch ~30% of issues; a manual expert review is needed before launch
4. **Touch target sizing** — verify 44×44 px minimums on physical iOS/Android devices, especially qty steppers
5. **Slow network testing** — test on throttled 3G in Chrome DevTools; skeleton screens should appear before content
6. **Replace placeholder content** — `[YOUR BRAND NAME]` in `lib/constants.ts`, contact email/phone, social links, real logo SVG
7. **Image CDN** — Unsplash images are fine for prototyping; production should use owned food photography on a CDN (Cloudflare, Imgix, or Vercel Blob)

---

## Internship Submission Notes

This project was built using AI-assisted development (Kiro IDE). The implementation demonstrates:

- **Modern React patterns** — Server Components by default, Client Components only where interactivity requires it, `useReducer` for complex state
- **TypeScript discipline** — explicit interfaces for every prop and data shape, no `any` types
- **Design system thinking** — tokens first, then components, then pages
- **Accessibility as a first-class concern** — not bolted on at the end
- **Performance-aware architecture** — image optimisation, font strategy, skeleton loading, lazy loading
- **Component composition** — small, focused, reusable components rather than monolithic page files

---

*Food Junction · Cloud Kitchen · Mumbai*
