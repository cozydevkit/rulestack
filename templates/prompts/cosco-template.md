---
name: COSCO Prompt Template
category: prompts
version: 0.1.0
author: CozyDevKit
---

# COSCO Prompt Template

Copy this template and fill in the blanks before sending to AI. Every section reduces ambiguity and prevents the AI from guessing.

---

## Template

```
CONTEXT:
- Stack: [e.g., .NET 8 / Angular 19 / PostgreSQL / EF Core]
- File: [exact path, e.g., src/app/features/property/property-list.component.ts]
- Patterns: [existing patterns to follow, e.g., CQRS, Result pattern, OnPush components]
- State: [what currently exists, e.g., "CRUD works, needs search/filter added"]

OBJECTIVE:
[One clear sentence describing the end result, e.g., "Add server-side search and filter to the property list endpoint and UI."]

SCOPE:
- MODIFY: [files to change, e.g., PropertyController.cs, PropertyService.cs, property-list.component.ts]
- CREATE: [new files if any, e.g., PropertyFilterDto.cs]
- DO NOT MODIFY: [files to leave alone, e.g., Property.cs entity, database migrations]

CONSTRAINTS:
- Technical: [required libraries/patterns, e.g., "Use FluentValidation for filter params"]
- Behavioral: [rules, e.g., "Return 400 for invalid filters, empty array for no results"]
- Style: [design rules, e.g., "Follow existing table component pattern, use design tokens"]
- Preserve: [what must not break, e.g., "Existing pagination must continue to work"]

OUTPUT:
[Choose one]
- Complete file(s) with all changes applied
- Surgical diff showing only changes with enough context
- Plan first, then implement after approval
- Debug first: diagnose the issue, explain root cause, then fix
```

---

## Usage Guide

### When to use each OUTPUT mode

| Mode | Use when |
|------|----------|
| Complete file | New files, or small files where diff is harder to read |
| Surgical diff | Modifying large existing files. Include 3 lines of context above/below |
| Plan first | Complex features, architectural decisions, or when you are unsure |
| Debug first | Something is broken and you do not know why |

### Tips for better results

1. **Be specific in CONTEXT.** "Angular component" is vague. "Standalone Angular 19 component with OnPush, uses signals" is precise.
2. **Name exact files in SCOPE.** AI works best when it knows exactly which files to touch and which to leave alone.
3. **State what to preserve in CONSTRAINTS.** If existing tests must still pass, say so.
4. **One objective per prompt.** "Add search and fix the delete bug" is two prompts.
5. **Include error messages verbatim.** When debugging, paste the exact error, not a summary.

### Example: filled template

```
CONTEXT:
- Stack: .NET 8 / EF Core 8 / PostgreSQL
- File: Nexora.RPTA.API/Controllers/PropertyController.cs
- Patterns: CQRS with MediatR, Result<T> pattern, FluentValidation
- State: GET /api/properties returns all properties with pagination

OBJECTIVE:
Add filtering by barangay and property classification to the property list endpoint.

SCOPE:
- MODIFY: PropertyController.cs, GetPropertiesQuery.cs, GetPropertiesQueryHandler.cs
- CREATE: GetPropertiesFilter.cs, GetPropertiesFilterValidator.cs
- DO NOT MODIFY: Property.cs, PropertyConfiguration.cs, migrations

CONSTRAINTS:
- Technical: Use FluentValidation for filter params. Use EF Core .Where() with IQueryable composition.
- Behavioral: Empty filter returns all results. Invalid filter values return 400.
- Style: Follow existing query handler patterns in the Queries/ folder.
- Preserve: Existing pagination and sorting must continue to work.

OUTPUT:
Surgical diff with 3 lines context.
```
