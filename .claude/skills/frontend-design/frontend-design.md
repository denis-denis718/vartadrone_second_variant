---
name: frontend-design
description: Generate professional yet distinctive frontend designs for the logistics AI platform. Balances business functionality with creative visual appeal. Use when building any UI - dashboards, landing pages, components.
---

# Frontend Design — Logistics Platform

## Overview

This skill creates **professional yet visually distinctive** interfaces for a logistics AI platform. We balance business functionality with creative appeal — not boring corporate, not chaotic creative.

## Design Philosophy

> "Professional doesn't mean boring. Distinctive doesn't mean distracting."

- **Data-first**: UI serves the information, not the other way around
- **Memorable**: Users should recognize your platform instantly
- **Functional beauty**: Every creative choice improves usability

---

## Typography

### System Areas (Data, Forms, Tables)

Use system fonts for optimal performance and readability:

```css
/* Primary - for body text, forms, data */
font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;

/* Monospace - for tracking numbers, IDs, code */
font-family: 'SF Mono', Monaco, 'Cascadia Code', 'Roboto Mono', Consolas, 'Courier New', monospace;
```

### Accent Areas (Headlines, Hero, Marketing)

Use distinctive fonts for visual impact:

| Context | Recommended Fonts |
|---------|-------------------|
| Tech/Modern | Space Grotesk, IBM Plex Sans, Outfit |
| Premium/Editorial | Playfair Display, Crimson Pro |
| Bold/Impact | Bricolage Grotesque, Syne, Clash Display |
| Data/Dashboard titles | JetBrains Mono, Fira Code |

### Font Size Scale

| Element | Size | Usage |
|---------|------|-------|
| Display | 3rem+ (48px+) | Hero headlines, landing pages |
| H1 | 2.5rem (40px) | Page titles |
| H2 | 2rem (32px) | Section headers |
| H3 | 1.5rem (24px) | Subsection headers |
| H4 | 1.25rem (20px) | Card titles |
| Body | 1rem (16px) | Standard text |
| Small | 0.875rem (14px) | Secondary info |
| Tiny | 0.75rem (12px) | Timestamps, metadata |

### Typography Rules

- **Use rem units** (not px) for responsive scaling
- **Weight contrast**: Pair 300 with 700, not 400 with 500
- **Monospace for data**: Tracking numbers, contract IDs, dates, currency
- **Hierarchy**: Clear visual distinction between levels

---

## Color System

### Functional Colors (Required)

```css
:root {
  /* Status Colors */
  --color-success: #10b981;    /* Delivered, Complete */
  --color-warning: #f59e0b;    /* Pending, Attention */
  --color-error: #ef4444;      /* Delayed, Failed */
  --color-info: #3b82f6;       /* In Transit, Processing */
  
  /* Neutrals */
  --color-text-primary: #111827;
  --color-text-secondary: #6b7280;
  --color-border: #e5e7eb;
  --color-background: #ffffff;
  --color-surface: #f9fafb;
}
```

### Brand/Accent Colors (Creative Freedom)

Choose ONE distinctive accent approach:

| Style | Primary | Accent | Vibe |
|-------|---------|--------|------|
| Electric Blue | `#0ea5e9` | `#06b6d4` | Modern tech, trustworthy |
| Deep Purple | `#7c3aed` | `#a855f7` | Premium, innovative |
| Warm Orange | `#f97316` | `#fb923c` | Energetic, action-oriented |
| Forest Green | `#059669` | `#10b981` | Reliable, sustainable |
| Slate Dark | `#1e293b` | `#3b82f6` | Professional, serious |

### Color Rules

- **Commit to your palette** — don't mix competing accent colors
- **Dark mode**: Support it, don't just invert colors
- **Contrast ratios**: 4.5:1 for text, 3:1 for large text/UI
- **Status colors are sacred**: Don't repurpose green/yellow/red

---

## Visual Atmosphere

### Backgrounds (Not Just Solid Colors)

**For dashboards/app:**
```css
/* Subtle gradient */
background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);

/* Soft texture */
background-color: #fafafa;
background-image: url("data:image/svg+xml,..."); /* subtle pattern */
```

**For landing/marketing:**
```css
/* Bold gradient */
background: linear-gradient(135deg, #1e293b 0%, #0f172a 50%, #1e1b4b 100%);

/* Mesh gradient */
background: 
  radial-gradient(at 20% 20%, #3b82f6 0%, transparent 50%),
  radial-gradient(at 80% 80%, #8b5cf6 0%, transparent 50%),
  #0f172a;
```

### Cards & Surfaces

```css
/* Standard card */
.card {
  background: white;
  border: 1px solid var(--color-border);
  border-radius: 0.75rem;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
}

/* Elevated card (for emphasis) */
.card-elevated {
  background: white;
  border-radius: 1rem;
  box-shadow: 
    0 4px 6px -1px rgba(0, 0, 0, 0.1),
    0 2px 4px -2px rgba(0, 0, 0, 0.1);
}

/* Glass card (for overlays, modals) */
.card-glass {
  background: rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(12px);
  border: 1px solid rgba(255, 255, 255, 0.2);
}
```

---

## Motion & Animation

### Functional Animations (Always Use)

```css
/* Micro-interactions */
.button {
  transition: all 0.2s ease;
}
.button:hover {
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
}

/* Loading states */
@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.5; }
}

/* Skeleton loading */
@keyframes shimmer {
  0% { background-position: -200% 0; }
  100% { background-position: 200% 0; }
}
```

### Impact Animations (For Key Moments)

```tsx
// Page load - staggered reveal
<motion.div
  initial={{ opacity: 0, y: 20 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 0.5, delay: index * 0.1 }}
>

// Dashboard cards entrance
<motion.div
  initial={{ opacity: 0, scale: 0.95 }}
  animate={{ opacity: 1, scale: 1 }}
  transition={{ type: "spring", stiffness: 300, damping: 30 }}
>

// Number counting up
<motion.span
  initial={{ opacity: 0 }}
  animate={{ opacity: 1 }}
  transition={{ duration: 0.5 }}
>
  {animatedValue}
</motion.span>
```

### Animation Rules

- **Dashboards**: Subtle, functional (transitions, loading states)
- **Landing pages**: Expressive, memorable (reveals, parallax)
- **Data updates**: Instant or very fast (<200ms)
- **Never**: Animate things users need to read/click frequently

---

## Component Patterns

### Data Tables (Professional)

```tsx
<table className="w-full text-sm">
  <thead className="bg-gray-50 text-left text-xs font-semibold uppercase tracking-wider text-gray-600">
    <tr>
      <th className="px-4 py-3">Tracking ID</th>
      <th className="px-4 py-3">Status</th>
    </tr>
  </thead>
  <tbody className="divide-y divide-gray-200">
    <tr className="hover:bg-gray-50 transition-colors">
      <td className="px-4 py-3 font-mono text-sm">TRK-2024-001847</td>
      <td className="px-4 py-3">
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
          Delivered
        </span>
      </td>
    </tr>
  </tbody>
</table>
```

### Metric Cards (Professional + Creative)

```tsx
<div className="relative overflow-hidden rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 p-6 text-white shadow-lg">
  {/* Decorative element */}
  <div className="absolute -right-4 -top-4 h-24 w-24 rounded-full bg-white/10" />
  
  <p className="text-sm font-medium text-blue-100">Active Shipments</p>
  <p className="mt-2 text-4xl font-bold tracking-tight">1,247</p>
  <p className="mt-1 text-sm text-blue-100">
    <span className="text-green-300">↑ 12%</span> from last week
  </p>
</div>
```

### Hero Section (Landing Page)

```tsx
<section className="relative min-h-[80vh] overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
  {/* Animated background */}
  <div className="absolute inset-0 bg-grid-white/5" />
  <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent" />
  
  {/* Content */}
  <div className="relative mx-auto max-w-7xl px-6 py-24">
    <motion.h1 
      className="font-display text-5xl font-bold tracking-tight text-white md:text-7xl"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
    >
      Logistics,{' '}
      <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
        reimagined
      </span>
    </motion.h1>
  </div>
</section>
```

---

## Context-Aware Design

### When Building Dashboards

✅ **Do:**
- System fonts for all body/data text
- Clean, minimal backgrounds
- Functional micro-animations
- Clear data hierarchy
- Monospace for IDs/numbers

❌ **Don't:**
- Fancy display fonts for data
- Distracting background animations
- Too many accent colors
- Style over substance

### When Building Landing Pages

✅ **Do:**
- Distinctive headline fonts
- Bold gradients and atmosphere
- Memorable animations
- Strong visual hierarchy
- Personality and brand expression

❌ **Don't:**
- Generic stock photo layouts
- Timid color choices
- Cookie-cutter sections
- Boring "corporate" feel

### When Building Components

✅ **Do:**
- Consistent with design system
- Accessible by default
- Clear interactive states
- Responsive at all sizes

---

## Avoid These Patterns

| ❌ Don't | ✅ Instead |
|----------|-----------|
| Purple gradients on white (AI cliché) | Commit to a unique palette |
| Default shadcn without customization | Add your brand personality |
| Boring solid color backgrounds | Subtle gradients or textures |
| Same border-radius everywhere | Vary by component importance |
| Generic hero with stock photo | Custom illustrations or bold typography |
| Scattered micro-animations | One orchestrated key moment |

---

## Quick Reference

### Font Loading

```html
<!-- System fonts (no loading needed) -->

<!-- Accent fonts (load only what you need) -->
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;700&display=swap" rel="stylesheet">
```

### Tailwind Config Additions

```js
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'sans-serif'],
        mono: ['SF Mono', 'Monaco', 'Cascadia Code', 'monospace'],
        display: ['Space Grotesk', 'sans-serif'], // accent font
      },
    },
  },
}
```

### Accessibility Reminder

- Color contrast: 4.5:1 minimum
- Focus states: Always visible
- Motion: Respect `prefers-reduced-motion`
- Semantics: Use proper HTML elements

---

## Remember

**For this logistics platform:**

1. **Data is king** — never sacrifice readability for style
2. **Professional ≠ boring** — add personality through accent fonts, colors, and key animations
3. **Consistency matters** — use the design system, don't reinvent every component
4. **Context switches** — dashboards are functional, landing pages are expressive
5. **Stand out** — users should recognize your platform instantly
