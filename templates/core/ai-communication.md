---
name: "AI Communication Protocol \u2014 The COSCO Formula"
category: core
version: 0.1.0
author: CozyDevKit
priority: critical
---

# AI Communication Protocol — The COSCO Formula

> Every prompt to an AI coding assistant should follow the COSCO structure.
> Vague prompts produce vague code. Structured prompts produce production code.

---

## The 5-Part Prompt Anatomy

### 1. Context

Tell the AI where it is. Without context, it guesses — and guesses wrong.

**What to include:**
- Tech stack (framework, language, version)
- File path being modified
- Existing patterns the codebase uses
- Current state of the feature (new, partially built, broken)
- Related files or dependencies

**Example:**
```
Context: Angular 19 standalone component. File: src/app/features/property/property-list.component.ts.
This component uses OnPush change detection, signals for state, and injects PropertyService
which returns Observable<Property[]>. The project uses Tailwind for styling.
Related: property.model.ts, property.service.ts, property-list.component.html.
```

### 2. Objective

State one clear goal. Not two. Not "and also." One.

**Bad:** "Fix the table and also add filtering and make it responsive"
**Good:** "Add a search input that filters the property table by owner name, client-side only"

**Rules:**
- One sentence, one verb, one outcome
- Use specific technical language, not vague wishes
- State the "what," not the "how" (unless you have a specific approach)

### 3. Scope

Define the blast radius. What files to touch, what NOT to touch.

**What to include:**
- Files to modify (explicit list)
- Files that are off-limits
- Use the word "ONLY" to set hard boundaries

**Example:**
```
Scope: Modify ONLY property-list.component.ts and property-list.component.html.
Do NOT modify property.service.ts, property.model.ts, or any routing files.
Do NOT add new dependencies.
```

### 4. Constraints

Set the behavioral guardrails.

**Types of constraints:**
- **Technical:** "Use signals, not BehaviorSubject" / "No new npm packages"
- **Behavioral:** "Do not refactor existing code" / "Preserve all comments"
- **Style:** "Match the existing naming pattern: camelCase for variables, PascalCase for types"
- **Anti-constraints:** "Do NOT use any() type" / "Do NOT use inline styles"

**Example:**
```
Constraints:
- Use Angular signals (signal, computed), not RxJS for local state
- Do NOT use any() — all types must be explicit
- Follow existing error handling pattern: catchError → toast notification
- Preserve all existing imports and functions
- No inline styles — use Tailwind classes only
```

### 5. Output

Tell the AI what format to deliver.

**Options:**
- **Complete file:** "Output the entire file with all changes" (for small files)
- **Surgical diff:** "Show only the changed sections with 3 lines of context" (for large files)
- **Plan first:** "Before coding, outline your approach in 3-5 bullet points for approval"
- **Debug first:** "Analyze the error, explain the root cause, then provide the fix"

**Example:**
```
Output: Provide the complete updated .ts and .html files.
Before writing code, list the 3 changes you will make for my approval.
```

---

## Complete COSCO Prompt Example

```
Context: Angular 19 standalone component.
File: src/app/features/property/property-list.component.ts
Uses OnPush, signals, PropertyService (Observable<Property[]>).
Tailwind for styles. Related: property.model.ts, property.service.ts.

Objective: Add a debounced search input that filters the displayed
property list by owner name (client-side filtering).

Scope: Modify ONLY property-list.component.ts and .html.
Do NOT touch the service, model, or routing files.

Constraints:
- Use signal + computed for filter state, not RxJS
- Debounce input by 300ms using rxjs debounceTime on the input event
- Preserve all existing functions and imports
- Match existing Tailwind class patterns for input styling
- No any() types

Output: Plan first (3-5 bullets), then complete files.
```

---

## The 4-Phase Build Cycle

When building a feature from scratch, never try to do everything at once. Follow these phases in order. Each phase is a separate prompt or session.

### Phase 1: Structure

Build the skeleton. No wiring, no integration, no real data.

**Goals:**
- Create component files, interfaces, and routing
- Hardcode placeholder data
- Establish the visual layout
- Verify the component renders without errors

**What to avoid:**
- API calls
- State management
- Error handling
- Loading states

**Prompt pattern:** "Create the skeleton for [component]. Use hardcoded mock data. No API integration. Focus on layout and type definitions."

---

### Phase 2: Functionality

Wire up the real data. Add state management, API calls, loading and error states.

**Goals:**
- Replace mock data with real API calls
- Add loading spinners and error messages
- Wire up form inputs to state
- Add navigation and routing parameters

**What to avoid:**
- Performance optimization
- Animations
- Edge cases
- Polish

**Prompt pattern:** "Wire [component] to [service]. Replace mock data with API calls. Add loading and error states. Preserve the existing layout structure."

---

### Phase 3: Polish

Make it production-quality. Add the details that separate a prototype from a product.

**Goals:**
- Debounced inputs
- Toast notifications for success/failure
- Keyboard navigation (Escape to close, Enter to submit)
- Responsive adjustments
- Subtle animations and transitions
- Form validation with user-friendly messages

**Prompt pattern:** "Polish [component]: add debounced search (300ms), toast notifications on save/error, keyboard shortcuts (Escape closes modal), and responsive layout adjustments for mobile."

---

### Phase 4: Edge Cases

Handle everything that can go wrong.

**Goals:**
- Empty states ("No properties found")
- Boundary conditions (0 items, 10,000 items, special characters)
- Permission checks (unauthorized users see read-only view)
- Network failure (offline banner, retry button)
- Concurrent modification (stale data detection)
- URL manipulation (invalid route params)

**Prompt pattern:** "Add edge case handling to [component]: empty state UI, loading skeleton for slow networks, graceful handling of 401/403/404/500 responses, and validation for [specific boundary]."

---

## Phase Checklist

| Phase | Focus | Skip Until Ready |
|---|---|---|
| 1. Structure | Files, types, layout, mock data | API, state, errors |
| 2. Functionality | API, state, loading, errors | Polish, edge cases |
| 3. Polish | UX details, animations, a11y | Edge cases |
| 4. Edge Cases | Failures, boundaries, permissions | — |

---

## Anti-Patterns to Avoid

1. **The Mega-Prompt** — Asking for everything in one prompt. Results in incomplete, buggy output.
2. **The Vague Wish** — "Make it better" / "Clean this up" / "Fix the issues." AI cannot read your mind.
3. **Missing Context** — Not specifying the framework, file, or existing patterns. AI will guess wrong.
4. **No Scope Boundary** — Not saying what to leave alone. AI will "improve" things you did not ask about.
5. **Assuming Memory** — Every prompt is a fresh start. Re-state critical context every time.

---

*Structure your prompts like you structure your code: clear, scoped, and intentional.*
