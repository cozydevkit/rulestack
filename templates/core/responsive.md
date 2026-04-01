---
name: Responsive Design Rules
category: core
version: 0.1.0
author: CozyDevKit
priority: critical
---

# Responsive Design Rules

> Mobile-first, breakpoint-driven, touch-friendly.
> Every component must work from 320px to 2560px.

---

## Mobile-First Approach

Write base styles for the smallest screen. Layer complexity upward with `min-width` queries.

```css
/* Base: mobile (< 480px) */
.container { padding: var(--space-4); }

/* Then enhance upward */
@media (min-width: 768px) {
  .container { padding: var(--space-6); }
}
```

**Never** write `max-width` queries as the primary strategy. They lead to override chains and specificity wars.

---

## Breakpoint System

Five named breakpoints. Use consistently across the entire project:

```css
:root {
  --bp-sm: 480px;    /* Large phones, landscape */
  --bp-md: 768px;    /* Tablets, portrait */
  --bp-lg: 1024px;   /* Tablets landscape, small laptops */
  --bp-xl: 1200px;   /* Desktops */
  --bp-2xl: 1440px;  /* Large desktops, wide monitors */
}

/* CSS cannot use custom properties in media queries.
   Use these values directly: */
/* @media (min-width: 480px)  — sm  */
/* @media (min-width: 768px)  — md  */
/* @media (min-width: 1024px) — lg  */
/* @media (min-width: 1200px) — xl  */
/* @media (min-width: 1440px) — 2xl */
```

### Breakpoint Mental Model

| Breakpoint | Target | Layout Shift |
|---|---|---|
| Base (< 480px) | Phones | Single column, stacked |
| sm (480px) | Large phones | Minor width adjustments |
| md (768px) | Tablets | 2-column layouts appear |
| lg (1024px) | Small laptops | Sidebar + main layouts |
| xl (1200px) | Desktops | Full multi-column layouts |
| 2xl (1440px) | Wide screens | Max-width containers, extra whitespace |

---

## Typography Scaling with clamp()

Use `clamp()` for fluid typography. No layout jumps between breakpoints:

```css
:root {
  /* clamp(minimum, preferred, maximum) */
  --text-fluid-sm: clamp(0.75rem, 0.7rem + 0.25vw, 0.875rem);
  --text-fluid-base: clamp(0.875rem, 0.8rem + 0.4vw, 1rem);
  --text-fluid-md: clamp(1.1rem, 1rem + 0.5vw, 1.25rem);
  --text-fluid-lg: clamp(1.25rem, 1rem + 1vw, 1.563rem);
  --text-fluid-xl: clamp(1.5rem, 1.2rem + 1.5vw, 1.953rem);
  --text-fluid-2xl: clamp(1.8rem, 1.4rem + 2vw, 2.441rem);
}

h1 { font-size: var(--text-fluid-2xl); }
h2 { font-size: var(--text-fluid-xl); }
h3 { font-size: var(--text-fluid-lg); }
body { font-size: var(--text-fluid-base); }
```

**Rule:** Headings and hero text always use `clamp()`. Body text may use fixed `rem` if variance is minimal.

---

## Touch Targets

Minimum interactive area: **44px x 44px** (WCAG 2.5.5 AAA).

```css
/* Minimum touch target */
.touchable {
  min-height: 44px;
  min-width: 44px;
  padding: var(--space-3) var(--space-4);
}

/* For icon-only buttons */
.icon-btn {
  width: 44px;
  height: 44px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

/* Adequate spacing between touch targets */
.touch-list > * + * {
  margin-top: var(--space-2); /* minimum 8px gap */
}
```

**Rules:**
- Buttons, links, inputs, checkboxes, and toggles must meet the 44px minimum
- Adjacent touch targets must have at least 8px gap
- On desktop (lg+), 32px minimum is acceptable for dense UIs

---

## Component Transformation Patterns

### Table to Card

Tables become stacked cards on mobile:

```css
/* Base: card layout */
.data-table { display: block; }
.data-table thead { display: none; }
.data-table tr {
  display: block;
  background: var(--bg-card);
  border-radius: var(--radius-md);
  padding: var(--space-4);
  margin-bottom: var(--space-3);
}
.data-table td {
  display: flex;
  justify-content: space-between;
  padding: var(--space-1) 0;
}
.data-table td::before {
  content: attr(data-label);
  font-weight: var(--font-semibold);
  color: var(--text-muted);
}

/* md+: restore table layout */
@media (min-width: 768px) {
  .data-table { display: table; }
  .data-table thead { display: table-header-group; }
  .data-table tr {
    display: table-row;
    background: none;
    border-radius: 0;
    padding: 0;
    margin: 0;
  }
  .data-table td {
    display: table-cell;
    padding: var(--space-3) var(--space-4);
  }
  .data-table td::before { display: none; }
}
```

### Grid to Stack

Multi-column grids collapse to single column:

```css
.grid-layout {
  display: grid;
  grid-template-columns: 1fr;
  gap: var(--space-4);
}

@media (min-width: 768px) {
  .grid-layout { grid-template-columns: repeat(2, 1fr); }
}

@media (min-width: 1024px) {
  .grid-layout { grid-template-columns: repeat(3, 1fr); }
}

@media (min-width: 1200px) {
  .grid-layout { grid-template-columns: repeat(4, 1fr); }
}
```

### Sidebar to Drawer

Sidebars become off-canvas drawers on mobile. Use `position: fixed` + `translateX(-100%)` at base, restore to `position: sticky` at `lg`.

---

## Image and Media Patterns

```css
/* Responsive images — always */
img {
  max-width: 100%;
  height: auto;
  display: block;
}

/* Aspect ratio containers */
.media-16-9 { aspect-ratio: 16 / 9; }
.media-4-3 { aspect-ratio: 4 / 3; }
.media-1-1 { aspect-ratio: 1 / 1; }

/* Responsive video/embed */
.embed-container {
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
}
.embed-container iframe {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
}

/* Art direction with <picture> */
/*
<picture>
  <source media="(min-width: 1024px)" srcset="hero-wide.webp">
  <source media="(min-width: 480px)" srcset="hero-medium.webp">
  <img src="hero-small.webp" alt="...">
</picture>
*/
```

---

## Spacing Adjustments per Breakpoint

Spacing tightens on mobile, expands on desktop:

```css
:root {
  /* Responsive container padding */
  --container-padding: var(--space-4);     /* 16px base */
  --section-gap: var(--space-6);           /* 32px base */
  --card-padding: var(--space-4);          /* 16px base */
}

@media (min-width: 768px) {
  :root {
    --container-padding: var(--space-6);   /* 32px */
    --section-gap: var(--space-7);         /* 48px */
    --card-padding: var(--space-5);        /* 24px */
  }
}

@media (min-width: 1200px) {
  :root {
    --container-padding: var(--space-8);   /* 64px */
    --section-gap: var(--space-8);         /* 64px */
    --card-padding: var(--space-6);        /* 32px */
  }
}

/* Max-width container to prevent ultra-wide sprawl */
.container {
  width: 100%;
  max-width: 1280px;
  margin-inline: auto;
  padding-inline: var(--container-padding);
}
```

---

## Responsive Checklist

- [ ] Base styles target mobile (no media query = smallest screen)
- [ ] All media queries use `min-width`, never `max-width` as primary
- [ ] Headings use `clamp()` for fluid scaling
- [ ] All touch targets are at least 44px on mobile
- [ ] Tables transform to cards below `md`
- [ ] Grids collapse to single column on mobile
- [ ] Images have `max-width: 100%` and `height: auto`
- [ ] Container has a max-width to prevent sprawl on ultrawide
- [ ] No horizontal scroll at any viewport width
- [ ] Tested at 320px, 768px, 1024px, and 1440px

---

*If it does not work at 320px, it does not work.*
