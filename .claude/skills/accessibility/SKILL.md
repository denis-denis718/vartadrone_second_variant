---
name: accessibility
description: Ensure web accessibility compliance (WCAG 2.1 AA). Use when creating UI components, reviewing accessibility, or fixing a11y issues.
allowed-tools: Read, Edit, Write, Grep, Glob
---

# Accessibility (A11y) Guidelines

## When to Use This Skill
- Creating new UI components
- Reviewing code for accessibility
- Fixing accessibility issues
- Implementing forms and interactive elements

## WCAG 2.1 AA Requirements

### 1. Perceivable

#### Color Contrast
- Normal text: 4.5:1 minimum
- Large text (18px+ or 14px+ bold): 3:1 minimum
- UI components: 3:1 minimum

```tsx
// ✅ Good - sufficient contrast
<p className="text-gray-900 bg-white">Text</p>

// ❌ Bad - low contrast
<p className="text-gray-400 bg-gray-100">Text</p>
```

#### Images
```tsx
// ✅ Informative image
<img src="chart.png" alt="Sales increased 25% in Q4" />

// ✅ Decorative image
<img src="decoration.png" alt="" role="presentation" />

// ❌ Bad - missing or unhelpful alt
<img src="chart.png" alt="image" />
```

### 2. Operable

#### Keyboard Navigation
```tsx
// ✅ All interactive elements must be keyboard accessible
<button onClick={handleClick}>Click me</button>

// ✅ Custom interactive element
<div
  role="button"
  tabIndex={0}
  onClick={handleClick}
  onKeyDown={(e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      handleClick();
    }
  }}
>
  Custom button
</div>

// ❌ Bad - not keyboard accessible
<div onClick={handleClick}>Click me</div>
```

#### Focus Indicators
```tsx
// ✅ Visible focus
<button className="focus:ring-2 focus:ring-blue-500 focus:ring-offset-2">
  Button
</button>

// ❌ Bad - hidden focus
<button className="focus:outline-none">Button</button>
```

#### Skip Links
```tsx
// Add at the top of the page
<a
  href="#main-content"
  className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4"
>
  Skip to main content
</a>
```

### 3. Understandable

#### Form Labels
```tsx
// ✅ Explicit label
<label htmlFor="email">Email</label>
<input id="email" type="email" />

// ✅ Implicit label
<label>
  Email
  <input type="email" />
</label>

// ❌ Bad - no label
<input type="email" placeholder="Email" />
```

#### Error Messages
```tsx
<div>
  <label htmlFor="email">Email</label>
  <input
    id="email"
    type="email"
    aria-invalid={hasError}
    aria-describedby={hasError ? 'email-error' : undefined}
  />
  {hasError && (
    <p id="email-error" role="alert" className="text-red-600">
      Please enter a valid email address
    </p>
  )}
</div>
```

### 4. Robust

#### Semantic HTML
```tsx
// ✅ Semantic structure
<header>
  <nav aria-label="Main navigation">...</nav>
</header>
<main id="main-content">
  <article>
    <h1>Page Title</h1>
    <section aria-labelledby="section-heading">
      <h2 id="section-heading">Section</h2>
    </section>
  </article>
</main>
<footer>...</footer>

// ❌ Bad - div soup
<div className="header">
  <div className="nav">...</div>
</div>
```

## Common ARIA Patterns

### Buttons
```tsx
// Icon-only button
<button aria-label="Close dialog">
  <XIcon aria-hidden="true" />
</button>

// Toggle button
<button aria-pressed={isPressed}>
  Toggle
</button>

// Loading button
<button disabled aria-busy="true">
  <Spinner aria-hidden="true" />
  Loading...
</button>
```

### Dialogs/Modals
```tsx
<div
  role="dialog"
  aria-modal="true"
  aria-labelledby="dialog-title"
  aria-describedby="dialog-description"
>
  <h2 id="dialog-title">Dialog Title</h2>
  <p id="dialog-description">Dialog description</p>
</div>
```

### Live Regions
```tsx
// For dynamic updates (toast notifications, etc.)
<div aria-live="polite" aria-atomic="true">
  {message}
</div>

// For urgent updates (errors)
<div role="alert">
  {errorMessage}
</div>
```

### Tabs
```tsx
<div role="tablist" aria-label="Settings tabs">
  <button
    role="tab"
    aria-selected={activeTab === 'general'}
    aria-controls="general-panel"
  >
    General
  </button>
</div>
<div
  role="tabpanel"
  id="general-panel"
  aria-labelledby="general-tab"
>
  Content
</div>
```

## Testing Checklist

### Manual Testing
- [ ] Navigate entire page with keyboard only
- [ ] All interactive elements have visible focus
- [ ] Screen reader announces content correctly
- [ ] Forms are usable without mouse
- [ ] Error messages are announced

### Automated Testing
```bash
# axe-core
npm install @axe-core/react

# eslint-plugin-jsx-a11y
npm install eslint-plugin-jsx-a11y
```

## Quick Reference

| Element | Required Accessibility |
|---------|----------------------|
| `<button>` | Accessible by default |
| `<a>` | Needs `href`, descriptive text |
| `<img>` | Needs `alt` attribute |
| `<input>` | Needs associated `<label>` |
| Icon button | Needs `aria-label` |
| Modal | Needs focus trap, `aria-modal` |
| Toast | Needs `aria-live` region |
