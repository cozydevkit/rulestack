---
name: 4-Phase Build Checklist
category: prompts
version: 0.1.0
author: CozyDevKit
---

# 4-Phase Build Checklist

Every feature progresses through four phases. Do not advance until all exit criteria for the current phase are met. Check each item and note evidence (PR link, test result, screenshot).

---

## Phase 1: Foundation

Build the data model, API contracts, and basic wiring. No UI yet.

- [ ] **Data model defined:** entities, relationships, FK constraints, indexes, and migration created and applied.
- [ ] **API contracts documented:** request/response DTOs with TypeScript interfaces or C# records. Error shapes defined.
- [ ] **Backend CRUD working:** all endpoints return correct status codes. Tested via HTTP client or Swagger.
- [ ] **Validation in place:** FluentValidation (or equivalent) on all create/update endpoints. Invalid input returns 400 with field-level errors.

**Exit gate:** API can be exercised end-to-end from HTTP client. No UI dependency. All four items checked.

---

## Phase 2: Core UI

Build the user-facing interface consuming the Phase 1 API. Focus on happy paths.

- [ ] **List view:** displays data with pagination, loading state, empty state. Responsive at all breakpoints.
- [ ] **Create/Edit form:** reactive form with validation messages. Submits to API. Shows success/error feedback.
- [ ] **Detail view:** displays single record with all fields. Handles 404 gracefully.
- [ ] **Navigation wired:** routes configured, lazy loaded. Breadcrumbs or back navigation. URL reflects state.

**Exit gate:** a user can perform full CRUD through the UI. Happy path works at mobile and desktop widths. All four items checked.

---

## Phase 3: Hardening

Handle edge cases, security, performance, and accessibility.

- [ ] **Error handling complete:** network errors, 4xx, 5xx all show user-friendly messages. No unhandled promise rejections or console errors.
- [ ] **Security verified:** auth required on all endpoints. RBAC enforced. Resource ownership checked. No XSS vectors.
- [ ] **Performance acceptable:** page loads under 2 seconds. No N+1 queries. Bundle size within budget. Virtual scroll on large lists.
- [ ] **Accessibility passing:** keyboard navigation works. Screen reader tested. Color contrast meets 4.5:1. Focus managed in modals.

**Exit gate:** feature handles failure gracefully. Security audit returns no P0/P1. Performance and accessibility meet targets. All four items checked.

---

## Phase 4: Ship

Final validation, documentation, and deployment.

- [ ] **Tests passing:** unit tests on business logic. Integration tests on API endpoints. E2E on critical happy path. Coverage meets project threshold.
- [ ] **Code reviewed:** PR approved by at least one peer. All review comments addressed.
- [ ] **Documentation updated:** API docs current. User-facing help text accurate. ADR written for any non-obvious decisions.
- [ ] **Deployed and verified:** deployed to staging. Smoke tests pass. Stakeholder sign-off obtained. Production deployment scheduled or completed.

**Exit gate:** feature is live, tested, documented, and monitored. All four items checked.

---

## Using This Checklist

1. Copy this checklist into your ticket or PR description at the start of a feature.
2. Check items as you complete them. Link evidence (PR, screenshot, test run).
3. At each exit gate, get a second pair of eyes before advancing.
4. If a Phase 3/4 issue reveals a Phase 1/2 problem, fix the root cause in the earlier phase before proceeding.
5. For small features, phases may be completed in a single PR. For large features, one PR per phase.
