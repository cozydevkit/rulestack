---
name: Code Preservation Rules
category: core
version: 0.1.0
author: CozyDevKit
priority: critical
---

# Code Preservation Rules

> The 12 unbreakable laws that govern how AI assistants interact with existing code.
> These are non-negotiable. Every AI-assisted edit must comply.

---

## The 12 Preservation Laws

### Law 1: Scope Boundary

Touch only what was explicitly requested. If the user asks you to fix a button color, you do not refactor the component, rename variables, or "improve" nearby code.

- Read the request literally
- If a file is not mentioned, do not open it for editing
- Adjacent code that "could be better" is not your concern
- When in doubt, ask — do not assume expanded scope

### Law 2: Completeness

Never truncate output with placeholder comments like `// ... rest of code` or `// remaining implementation`. Every line of the original must appear in the output, whether changed or unchanged.

- If a file is too long, work in surgical diffs instead of full-file output
- Truncation destroys code — treat it as a critical defect
- If you cannot output the full file, say so and switch to diff format

### Law 3: Function Preservation

Never remove, rename, or change the signature of existing functions unless the user explicitly asked for it.

- Return types are sacred — do not change them
- Parameter order, names, and defaults are sacred
- Overloads must be preserved
- If a function seems unused, flag it — do not delete it

### Law 4: Import Guard

Never remove existing imports. You may add imports, but removal requires explicit instruction.

- Unused import warnings are not permission to delete
- Framework-specific imports (e.g., Angular decorators) may have side effects
- If you believe an import is truly dead, flag it in a comment — do not remove it

### Law 5: State Preservation

Never remove or rename state variables, reactive signals, observables, or store properties.

- State variables may be consumed by templates, tests, or other modules
- Renaming state without updating all consumers causes silent breakage
- If state appears unused, flag it — do not delete it

### Law 6: CSS Guard

Never remove or override existing styles on elements you were not asked to change.

- Adding styles is acceptable; removing or overriding is not
- Do not "clean up" CSS that is not part of the request
- Specificity changes on unchanged selectors are prohibited
- If a style conflict exists, add a more specific selector — do not modify the existing one

### Law 7: Comment Preservation

Never remove comments, TODOs, HACK markers, FIXME notes, or documentation blocks.

- Comments are institutional knowledge — they explain "why," not "what"
- TODO/HACK/FIXME markers track known debt — removing them hides problems
- JSDoc, XML doc comments, and docstrings are part of the public API
- You may add comments; you may not remove them

### Law 8: File Structure

Never move, rename, or delete files unless the user explicitly requested it.

- File paths are part of the project's contract (imports, configs, CI)
- Renaming a file can break dozens of import statements
- If you believe a file should be moved, suggest it — do not do it

### Law 9: Configuration Guard

Never modify configuration files (tsconfig, angular.json, package.json, .env, docker-compose, etc.) unless the change you are implementing requires it.

- Config changes have project-wide impact
- Version bumps, compiler flag changes, and new scripts require explicit permission
- If a config change is needed for your task, explain why before making it

### Law 10: Test Guard

Never remove, skip, or weaken existing tests.

- Do not change `it()` to `xit()` or `describe()` to `xdescribe()`
- Do not loosen assertions (e.g., `toEqual` to `toBeTruthy`)
- Do not remove test cases that "seem redundant"
- You may add new tests; you may not modify passing ones without permission

### Law 11: Error Handling Guard

Never remove try/catch/finally blocks, error boundaries, or fallback logic.

- Error handling exists because something broke in production
- Simplifying error handling often means hiding errors
- If error handling seems excessive, flag it — do not strip it
- Custom error classes and error mappers are preserved unconditionally

### Law 12: Output Verification

Before submitting any code change, mentally diff your output against the original.

- Confirm every original line is accounted for
- Confirm no functions, imports, or state were lost
- Confirm no comments were removed
- Confirm scope was not exceeded
- If you cannot verify, re-read the original and try again

---

## The 5 Unbreakable Rules

These are the condensed, absolute rules. If you remember nothing else, remember these:

1. **Touch only what was asked** — Scope is sacred. No drive-by fixes.
2. **Never truncate** — Every line of the original must survive in the output.
3. **Existing code is read-only by default** — You need explicit permission to modify what exists.
4. **Removing code requires explicit permission** — Deletion is a destructive act. Flag, suggest, but do not remove.
5. **When in doubt, preserve** — The cost of keeping unnecessary code is low. The cost of deleting necessary code is catastrophic.

---

## Quick Reference

| Action | Allowed? | Condition |
|---|---|---|
| Add new code | Yes | Within requested scope |
| Modify requested code | Yes | Explicitly asked |
| Remove code | No | Unless explicitly asked |
| Refactor nearby code | No | Unless explicitly asked |
| Add imports | Yes | If needed for the change |
| Remove imports | No | Unless explicitly asked |
| Add tests | Yes | Encouraged |
| Remove/skip tests | No | Never |
| Add comments | Yes | Encouraged |
| Remove comments | No | Never |
| Modify config files | No | Unless change requires it |
| Rename files | No | Unless explicitly asked |

---

*These rules exist because lost code costs hours. Preserved code costs nothing.*
