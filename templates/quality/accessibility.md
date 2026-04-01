---
name: Accessibility Rules
category: quality
version: 0.1.0
author: CozyDevKit
---

# Accessibility Rules (WCAG 2.2 AA)

Accessibility is not optional. These rules ensure the application is usable by everyone, including people using assistive technology.

## Semantic HTML First

- Use `<button>` for actions, `<a>` for navigation. Never `<div onclick>`.
- Use `<nav>`, `<main>`, `<header>`, `<footer>`, `<section>`, `<article>` for page structure.
- Use `<h1>` through `<h6>` in order. Never skip levels. One `<h1>` per page.
- Use `<ul>`/`<ol>` for lists. `<table>` for tabular data (with `<th>` and `scope`).
- Use `<label>` with `for` attribute on every form input. No placeholder-only labels.
- Use `<fieldset>` and `<legend>` for radio/checkbox groups.
- ARIA is a last resort. If a native HTML element does the job, use it.

## ARIA: When Semantic HTML Is Not Enough

- `aria-label`: label for elements with no visible text (icon buttons, search inputs).
- `aria-labelledby`: point to an existing visible label element.
- `aria-describedby`: additional help text or error messages linked to inputs.
- `aria-live="polite"`: announce dynamic content changes (toast messages, search results count).
- `aria-expanded`: toggle state for accordions, dropdowns, menus.
- `aria-hidden="true"`: hide decorative elements from screen readers.
- Never use `role` to override a native element's role. Use the correct element instead.

## Keyboard Navigation

- Every interactive element must be reachable via Tab key.
- Tab order must follow visual reading order (left-to-right, top-to-bottom).
- Custom widgets (dropdowns, date pickers, tabs) must support arrow keys.
- Visible focus indicator on all interactive elements. Never `outline: none` without a replacement.
- Escape key closes modals, popups, and dropdowns.
- Enter/Space activates buttons and links.
- Skip-to-content link as the first focusable element on the page.

## Color Contrast

- **Normal text:** 4.5:1 contrast ratio minimum.
- **Large text (18px+ bold, 24px+ regular):** 3:1 minimum.
- **UI components and graphics:** 3:1 against adjacent colors.
- Never convey meaning through color alone. Add icons, patterns, or text labels.
- Test with browser DevTools contrast checker or axe extension.
- Support `prefers-color-scheme` if dark mode is offered. Both themes must meet contrast.

## Focus Management

- **Modal dialogs:** trap focus inside. On open, move focus to first interactive element. On close, return focus to the trigger.
- **Route changes:** move focus to main content or page heading after navigation.
- **Dynamic content:** when new content appears (accordion, tab panel), move focus to it or announce via `aria-live`.
- **Delete confirmations:** after deletion, move focus to a logical next element (previous item, list heading).
- **Error summary:** on form submission failure, move focus to error summary at top of form.

## Touch Target Size

- Minimum touch target: 44x44 CSS pixels (WCAG 2.2 Level AA).
- Spacing between targets: at least 8px to prevent accidental taps.
- Applies to buttons, links, checkboxes, radio buttons, and any tappable element.
- Inline text links in paragraphs are exempt but should be clearly distinguishable.

## Motion and Animation

- Respect `prefers-reduced-motion: reduce`. Disable or minimize animations.
- No content that flashes more than 3 times per second.
- Auto-playing carousels and animations must have pause/stop controls.
- Transitions should be short (150-300ms) and serve a functional purpose.

```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
  }
}
```

## Screen Reader Testing Checklist

- [ ] Page has a descriptive `<title>` that updates on route change.
- [ ] Headings convey page structure when navigated by heading shortcut.
- [ ] Images have meaningful `alt` text (or `alt=""` for decorative).
- [ ] Form inputs announce their label, required state, and errors.
- [ ] Dynamic content updates announced via `aria-live`.
- [ ] Tables have headers and are navigable by row/column.
- [ ] Custom widgets announce their role, state, and value.

## Testing Tools

- **Automated:** axe-core (browser extension or CI integration), Lighthouse accessibility audit.
- **Manual:** keyboard-only navigation test, screen reader (NVDA on Windows, VoiceOver on Mac).
- **Contrast:** Chrome DevTools color picker, WebAIM contrast checker.
- **Automated catches ~30% of issues.** Manual testing is required for the rest.

## Accessibility Checklist

Before shipping:

- [ ] Semantic HTML used throughout (no div-soup)
- [ ] All interactive elements keyboard accessible
- [ ] Color contrast meets 4.5:1 for text
- [ ] Focus managed in modals and route changes
- [ ] Touch targets are 44x44px minimum
- [ ] `prefers-reduced-motion` respected
- [ ] Screen reader tested (headings, forms, dynamic content)
- [ ] No axe-core violations at AA level
