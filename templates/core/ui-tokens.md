---
name: UI Design Token System
category: core
version: 0.1.0
author: CozyDevKit
priority: critical
---

# UI Design Token System

> A framework-agnostic, CSS-variable-based token system for consistent UI.
> All components reference tokens — never raw color values or magic numbers.

---

## Background Hierarchy

Four tiers from deepest surface to most elevated:

```css
:root {
  /* Tier 1: Void — page background, the deepest layer */
  --bg-void: #0a0a0f;

  /* Tier 2: Surface — main content areas, panels, sidebars */
  --bg-surface: #12121a;

  /* Tier 3: Card — cards, modals, dropdowns, popovers */
  --bg-card: #1a1a26;

  /* Tier 4: Elevated — tooltips, floating elements, highlighted rows */
  --bg-elevated: #242436;
}
```

**Rule:** Every container must use exactly one tier. Nested containers go up one tier. Never skip tiers.

---

## Text Hierarchy

Three tiers for text contrast:

```css
:root {
  /* Primary — headings, labels, important content */
  --text-primary: #f0f0f5;

  /* Secondary — body text, descriptions */
  --text-secondary: #a0a0b0;

  /* Muted — placeholders, disabled text, captions */
  --text-muted: #606070;
}
```

**Rule:** Body text uses `--text-secondary`. Only headings and emphasis use `--text-primary`. Decorative or disabled text uses `--text-muted`.

---

## Accent Color System

One primary accent plus five semantic colors:

```css
:root {
  /* Primary accent — CTAs, active states, links */
  --accent-primary: #6366f1;
  --accent-primary-hover: #818cf8;
  --accent-primary-subtle: rgba(99, 102, 241, 0.12);

  /* Semantic: Success */
  --color-success: #22c55e;
  --color-success-subtle: rgba(34, 197, 94, 0.12);

  /* Semantic: Warning */
  --color-warning: #f59e0b;
  --color-warning-subtle: rgba(245, 158, 11, 0.12);

  /* Semantic: Danger */
  --color-danger: #ef4444;
  --color-danger-subtle: rgba(239, 68, 68, 0.12);

  /* Semantic: Info */
  --color-info: #3b82f6;
  --color-info-subtle: rgba(59, 130, 246, 0.12);

  /* Semantic: Neutral */
  --color-neutral: #64748b;
  --color-neutral-subtle: rgba(100, 116, 139, 0.12);
}
```

**Rule:** Every semantic color has a `*-subtle` variant for backgrounds. Never use raw hex in component styles.

---

## Border System

Borders use rgba — never solid named colors:

```css
:root {
  --border-default: rgba(255, 255, 255, 0.08);
  --border-hover: rgba(255, 255, 255, 0.14);
  --border-active: rgba(99, 102, 241, 0.5);
  --border-error: rgba(239, 68, 68, 0.5);
}
```

**Rule:** Borders are translucent so they adapt to any background tier. Never use `border-color: #333`.

---

## Spacing Scale

8px base grid. All spacing uses these tokens:

```css
:root {
  --space-1: 0.25rem;   /* 4px  — tight internal padding */
  --space-2: 0.5rem;    /* 8px  — base unit */
  --space-3: 0.75rem;   /* 12px — compact gaps */
  --space-4: 1rem;      /* 16px — standard padding */
  --space-5: 1.5rem;    /* 24px — section gaps */
  --space-6: 2rem;      /* 32px — card padding */
  --space-7: 3rem;      /* 48px — section spacing */
  --space-8: 4rem;      /* 64px — page-level spacing */
}
```

**Rule:** No magic numbers. Every `margin`, `padding`, and `gap` uses a spacing token.

---

## Border Radius Tokens

```css
:root {
  --radius-sm: 4px;     /* Badges, small chips */
  --radius-md: 8px;     /* Buttons, inputs, cards */
  --radius-lg: 12px;    /* Modals, large cards */
  --radius-pill: 9999px; /* Pills, fully rounded */
}
```

---

## Typography Scale

1.25 ratio (Major Third). Base size 1rem (16px):

```css
:root {
  --text-xs: 0.64rem;    /* 10.24px — fine print */
  --text-sm: 0.8rem;     /* 12.8px  — captions */
  --text-base: 1rem;     /* 16px    — body */
  --text-md: 1.25rem;    /* 20px    — subheadings */
  --text-lg: 1.563rem;   /* 25px    — section titles */
  --text-xl: 1.953rem;   /* 31.25px — page titles */
  --text-2xl: 2.441rem;  /* 39px    — hero text */

  --leading-tight: 1.25;
  --leading-normal: 1.5;
  --leading-relaxed: 1.75;

  --font-normal: 400;
  --font-medium: 500;
  --font-semibold: 600;
  --font-bold: 700;
}
```

---

## Shadow System

Three levels of elevation:

```css
:root {
  /* Subtle — cards at rest */
  --shadow-subtle: 0 1px 3px rgba(0, 0, 0, 0.25),
                   0 1px 2px rgba(0, 0, 0, 0.15);

  /* Medium — hover states, dropdowns */
  --shadow-medium: 0 4px 12px rgba(0, 0, 0, 0.3),
                   0 2px 4px rgba(0, 0, 0, 0.2);

  /* Strong — modals, popovers, floating actions */
  --shadow-strong: 0 12px 40px rgba(0, 0, 0, 0.4),
                   0 4px 12px rgba(0, 0, 0, 0.25);
}
```

---

## Interactive States

Every interactive element must define all five states:

```css
:root {
  /* Transition for all interactive elements */
  --transition-fast: 150ms ease;
  --transition-normal: 250ms ease;
}

/* Pattern: Button example */
.btn {
  background: var(--accent-primary);
  color: var(--text-primary);
  border: 1px solid transparent;
  border-radius: var(--radius-md);
  transition: all var(--transition-fast);
}

/* Hover — visual lift */
.btn:hover {
  background: var(--accent-primary-hover);
  box-shadow: var(--shadow-medium);
}

/* Active — pressed down */
.btn:active {
  transform: scale(0.98);
  box-shadow: var(--shadow-subtle);
}

/* Focus — keyboard navigation ring */
.btn:focus-visible {
  outline: 2px solid var(--accent-primary);
  outline-offset: 2px;
}

/* Disabled — reduced opacity, no interaction */
.btn:disabled {
  opacity: 0.4;
  pointer-events: none;
  cursor: not-allowed;
}
```

**Rule:** Never omit `:focus-visible`. Keyboard accessibility is mandatory. Use `focus-visible`, not `focus`, to avoid polluting mouse interactions.

---

## Light Theme Override

To support light mode, override the same tokens:

```css
[data-theme="light"] {
  --bg-void: #f5f5f7;
  --bg-surface: #ffffff;
  --bg-card: #f0f0f3;
  --bg-elevated: #e8e8ed;

  --text-primary: #111118;
  --text-secondary: #555566;
  --text-muted: #999aaa;

  --border-default: rgba(0, 0, 0, 0.08);
  --border-hover: rgba(0, 0, 0, 0.14);

  --shadow-subtle: 0 1px 3px rgba(0, 0, 0, 0.08);
  --shadow-medium: 0 4px 12px rgba(0, 0, 0, 0.1);
  --shadow-strong: 0 12px 40px rgba(0, 0, 0, 0.15);
}
```

---

## Usage Checklist

- [ ] All colors reference tokens, never raw hex/rgb in components
- [ ] Background tiers are not skipped (void -> surface -> card -> elevated)
- [ ] Text colors follow the three-tier hierarchy
- [ ] All spacing uses `--space-*` tokens
- [ ] All interactive elements have five states defined
- [ ] `:focus-visible` is never omitted
- [ ] Borders use rgba tokens, not solid colors

---

*Tokens are the contract between design and code. Break the contract, break consistency.*
