---
name: figma-implementation
description: Implement designs from Figma mockups and screenshots. Use when converting Figma designs to React code, extracting design tokens, or analyzing UI mockups.
allowed-tools: Read, Edit, Write, Bash, Grep, Glob
---

# Figma Design Implementation

## When to Use This Skill
- Received a screenshot or image of a Figma design
- Need to implement a UI from a mockup
- Extracting design tokens from a design
- Converting design specifications to code

## Design Analysis Process

### Step 1: Visual Inspection
When you receive a design image:

1. **Layout Structure**
   - Identify main sections (header, content, sidebar, footer)
   - Note the grid system (columns, gutters)
   - Understand the visual hierarchy

2. **Color Palette**
   - Primary colors (brand, CTA buttons)
   - Secondary colors (accents)
   - Neutral colors (text, backgrounds, borders)
   - Semantic colors (success, error, warning)

3. **Typography**
   - Heading styles (h1-h6 sizes, weights)
   - Body text (size, line-height)
   - Special text (captions, labels)

4. **Spacing**
   - Section padding
   - Component margins
   - Internal spacing (gap between elements)

5. **Components**
   - Buttons (variants, sizes, states)
   - Inputs (normal, focus, error states)
   - Cards, modals, navigation

### Step 2: Token Extraction

Create design tokens in this format:

```typescript
// src/styles/tokens.ts
export const tokens = {
  colors: {
    primary: {
      50: '#eff6ff',
      500: '#3b82f6',
      600: '#2563eb',
      700: '#1d4ed8',
    },
    neutral: {
      50: '#fafafa',
      100: '#f4f4f5',
      900: '#18181b',
    },
  },
  spacing: {
    xs: '0.25rem',  // 4px
    sm: '0.5rem',   // 8px
    md: '1rem',     // 16px
    lg: '1.5rem',   // 24px
    xl: '2rem',     // 32px
  },
  typography: {
    fontFamily: {
      sans: ['Inter', 'system-ui', 'sans-serif'],
      display: ['Cal Sans', 'Inter', 'sans-serif'],
    },
    fontSize: {
      xs: '0.75rem',
      sm: '0.875rem',
      base: '1rem',
      lg: '1.125rem',
      xl: '1.25rem',
      '2xl': '1.5rem',
      '3xl': '1.875rem',
    },
  },
  borderRadius: {
    sm: '0.25rem',
    md: '0.5rem',
    lg: '0.75rem',
    full: '9999px',
  },
};
```

### Step 3: Tailwind Config

Map tokens to Tailwind:

```javascript
// tailwind.config.js
module.exports = {
  theme: {
    extend: {
      colors: {
        primary: {
          50: '#eff6ff',
          // ... from tokens
        },
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['Cal Sans', 'Inter', 'sans-serif'],
      },
    },
  },
};
```

## Implementation Guidelines

### Mobile-First Approach
```tsx
// Start with mobile, add breakpoints for larger screens
<div className="p-4 md:p-6 lg:p-8">
  <h1 className="text-2xl md:text-3xl lg:text-4xl">
    Title
  </h1>
</div>
```

### Component States
Always implement all states:
```tsx
<button
  className="
    bg-primary-600 text-white
    hover:bg-primary-700
    focus:ring-2 focus:ring-primary-500 focus:ring-offset-2
    active:bg-primary-800
    disabled:opacity-50 disabled:cursor-not-allowed
    transition-colors
  "
>
  Button
</button>
```

### Responsive Images
```tsx
<img
  src={imageSrc}
  alt="Descriptive alt text"
  className="w-full h-auto object-cover"
  loading="lazy"
/>
```

## Common Figma-to-Tailwind Mappings

| Figma Property | Tailwind Class |
|----------------|----------------|
| Auto Layout (horizontal) | `flex flex-row` |
| Auto Layout (vertical) | `flex flex-col` |
| Gap: 16 | `gap-4` |
| Padding: 24 | `p-6` |
| Border Radius: 8 | `rounded-lg` |
| Drop Shadow (sm) | `shadow-sm` |
| Fill: #3B82F6 | `bg-blue-500` |

## Quality Checklist
- [ ] Matches design visually
- [ ] Responsive at all breakpoints
- [ ] All states implemented (hover, focus, etc.)
- [ ] Accessible (ARIA, contrast, keyboard)
- [ ] Performance optimized (lazy loading, etc.)
