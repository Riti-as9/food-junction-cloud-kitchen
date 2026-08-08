# Project Structure

## Overview
This Next.js 14 application uses the App Router with TypeScript and Tailwind CSS, organized for scalability and maintainability.

---

## Directory Structure

```
cloud-kitchen/
├── app/                          # Next.js App Router
│   ├── layout.tsx               # Root layout with fonts
│   ├── page.tsx                 # Home page
│   ├── globals.css              # Global styles & design tokens
│   └── favicon.ico              # Site favicon
│
├── components/                   # React components
│   ├── layout/                  # Layout components
│   │   ├── Header.tsx           # Site header with navigation
│   │   └── Footer.tsx           # Site footer
│   └── ui/                      # Reusable UI components
│       ├── Button.tsx           # Button component with variants
│       └── Card.tsx             # Card component family
│
├── lib/                         # Utility functions
│   ├── utils.ts                 # General utilities (formatting, validation)
│   └── constants.ts             # App constants and configuration
│
├── types/                       # TypeScript type definitions
│   └── index.ts                 # Core types (MenuItem, Order, etc.)
│
├── public/                      # Static assets
│   └── (images, fonts, etc.)
│
├── tailwind.config.ts           # Tailwind configuration
├── tsconfig.json                # TypeScript configuration
├── next.config.ts               # Next.js configuration
├── package.json                 # Dependencies
├── DESIGN_SYSTEM.md             # Design system documentation
└── PROJECT_STRUCTURE.md         # This file
```

---

## Key Directories Explained

### `/app`
Next.js App Router directory. Each folder represents a route.
- `layout.tsx` - Shared layout wrapper (header, fonts, metadata)
- `page.tsx` - Page component for that route
- `globals.css` - Global styles, CSS variables, design tokens

**Future routes will be organized as:**
```
app/
├── (marketing)/         # Marketing pages (home, about)
├── menu/               # Menu browsing
├── cart/               # Shopping cart
├── checkout/           # Checkout flow
└── orders/            # Order tracking
```

### `/components`
Reusable React components organized by purpose.

#### `/components/layout`
Structural components used across pages:
- `Header.tsx` - Navigation, logo, cart icon
- `Footer.tsx` - Footer links, contact info

#### `/components/ui`
Pure UI components (buttons, cards, inputs, etc.):
- `Button.tsx` - Flexible button with variants and sizes
- `Card.tsx` - Card components with composition API

**Future additions:**
- `Input.tsx` - Form inputs
- `Modal.tsx` - Modal dialogs
- `Badge.tsx` - Tags for dietary info
- `Spinner.tsx` - Loading indicators

### `/lib`
Utility functions and shared logic.

- `utils.ts` - Helper functions (formatting, validation, class merging)
- `constants.ts` - App-wide constants (brand info, config, routes)

**Future additions:**
- `api.ts` - API client functions
- `hooks.ts` - Custom React hooks
- `context.ts` - React context providers

### `/types`
TypeScript type definitions for type safety.

Current types cover:
- Menu items and categories
- Orders and order status
- Customer data
- Delivery addresses

### `/public`
Static assets served directly.

**Planned structure:**
```
public/
├── images/
│   ├── hero/
│   ├── menu/
│   └── brand/
├── fonts/              # Custom fonts if needed
└── favicon.ico
```

---

## Technology Stack

### Core
- **Next.js 14** - React framework with App Router
- **React 18** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first styling

### Fonts
- **Inter** - Sans-serif for body text (Google Fonts)
- **Playfair Display** - Serif for headings (Google Fonts)

### Development
- **ESLint** - Code linting
- **PostCSS** - CSS processing for Tailwind

---

## Design System Integration

The design system is implemented through:

1. **CSS Variables** (`globals.css`)
   - Color tokens
   - Spacing scale
   - Typography scale
   - Border radius values
   - Shadow definitions

2. **Tailwind Config** (`tailwind.config.ts`)
   - Extended theme with custom colors
   - Custom spacing utilities
   - Font family definitions

3. **Component Classes** (`globals.css` @layer components)
   - `.btn` and variants
   - `.card`
   - `.container-custom`

---

## Naming Conventions

### Files
- **React Components**: PascalCase (e.g., `Header.tsx`, `MenuItem.tsx`)
- **Utilities**: camelCase (e.g., `utils.ts`, `constants.ts`)
- **Types**: camelCase (e.g., `index.ts` in `/types`)

### CSS Classes
- **Utility classes**: Tailwind utilities
- **Component classes**: kebab-case (e.g., `.btn-primary`)
- **Custom utilities**: kebab-case (e.g., `.container-custom`)

### TypeScript
- **Interfaces**: PascalCase (e.g., `MenuItem`, `Order`)
- **Types**: PascalCase (e.g., `OrderStatus`)
- **Functions**: camelCase (e.g., `formatPrice`, `calculateTotal`)
- **Constants**: UPPER_SNAKE_CASE for true constants

---

## Development Workflow

### Running the Development Server
```bash
npm run dev
```
Starts at `http://localhost:3000`

### Building for Production
```bash
npm run build
npm start
```

### Linting
```bash
npm run lint
```

---

## Next Steps for Development

### Immediate Tasks
1. Add real brand logo to `Header.tsx` and `Footer.tsx`
2. Create menu data (mock or from API)
3. Build out page structure (Menu, About, Contact)

### Feature Development Order
1. **Menu Page** - Display menu items with categories
2. **Cart System** - Add to cart, view cart, update quantities
3. **Checkout Flow** - Address input, payment, order placement
4. **Order Tracking** - View order status
5. **About/Contact Pages** - Brand story, contact form

### Component Library Expansion
- Form inputs with validation
- Modal/Dialog components
- Toast notifications
- Image galleries
- Loading states

---

## Code Quality Guidelines

### TypeScript
- Use explicit types for props and function returns
- Avoid `any` type
- Use interfaces for object shapes

### React
- Functional components with hooks
- Server components by default (App Router)
- Client components only when needed (use `'use client'`)

### Styling
- Tailwind utilities first
- Custom classes only for repeated patterns
- Responsive design with mobile-first approach

### File Organization
- One component per file
- Co-locate related files when appropriate
- Keep components focused and composable

---

## Performance Considerations

- **Image Optimization**: Use Next.js `<Image>` component
- **Font Loading**: Using `next/font` for automatic optimization
- **Code Splitting**: Automatic with App Router
- **SSR/SSG**: Leverage for fast initial loads
- **Mobile Performance**: Critical for food ordering (target <3s load time)
