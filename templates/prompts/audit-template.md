---
name: Role-Based Audit Template
category: prompts
version: 0.1.0
author: CozyDevKit
---

# Role-Based Audit Template

Use this template to run a focused audit from any role's perspective. Copy, fill in the bracketed sections, and send to AI.

---

## Template

```
You are a [ROLE: e.g., Security Engineer | Backend Developer | QA Tester | DevOps Engineer].

Perform a full audit of this [TARGET: e.g., API module | Angular feature | database schema | deployment pipeline].

## Scope
- Files/modules to audit: [list exact paths or module names]
- Out of scope: [what to skip]

## Evaluate against:
1. [Criterion 1: e.g., "All endpoints validate input at the boundary"]
2. [Criterion 2: e.g., "No N+1 query patterns in data access layer"]
3. [Criterion 3: e.g., "Error responses follow the standard envelope format"]
4. [Criterion 4: e.g., "Auth checks on every endpoint, resource ownership enforced"]
5. [Criterion 5: e.g., "No secrets in source code or configuration files"]

## For each issue found, classify as:
- **P0 CRITICAL:** Must fix before production. Security vulnerabilities, data loss risks, broken core functionality.
- **P1 HIGH:** Should fix in the next sprint. Significant bugs, missing validation, performance risks.
- **P2 MEDIUM:** Fix when convenient. Code quality, minor UX issues, missing edge case handling.

## Output format:
Prioritized gap list with:
- Severity (P0/P1/P2)
- File path and line number (or function name)
- Description of the issue
- Recommended fix (one sentence)
- Effort estimate (S/M/L)
```

---

## Pre-built Audit Prompts

### Security Audit

```
You are a Security Engineer. Audit this API module for vulnerabilities.

Evaluate against:
1. OWASP Top 10 coverage (injection, broken auth, access control)
2. Input validation at every boundary
3. Auth/RBAC enforcement on all endpoints
4. No secrets in code, logs, or error responses
5. Dependency vulnerabilities (npm audit / dotnet audit)
6. Security headers (CSP, HSTS, X-Frame-Options)
```

### Backend Code Audit

```
You are a Backend Developer. Audit this service layer for code quality.

Evaluate against:
1. CQRS separation (commands vs queries properly split)
2. Validation pipeline (FluentValidation at boundary)
3. EF Core patterns (AsNoTracking, no N+1, proper Includes)
4. Result pattern (no throwing for business logic errors)
5. Async/await correctness (no blocking calls)
6. REST conventions (correct status codes, error envelope)
```

### Frontend Audit

```
You are a Frontend Developer. Audit this Angular feature module.

Evaluate against:
1. Component architecture (smart/dumb separation)
2. State management (appropriate level, no duplication)
3. Memory leaks (subscriptions cleaned up)
4. Accessibility (semantic HTML, keyboard nav, ARIA)
5. Performance (OnPush, trackBy, lazy loading)
6. Error/loading/empty state handling
```

### Infrastructure Audit

```
You are a DevOps Engineer. Audit the deployment and infrastructure setup.

Evaluate against:
1. Docker best practices (multi-stage, non-root, health checks)
2. CI/CD pipeline completeness (build, test, scan, deploy, verify)
3. Environment parity (dev/staging/prod configuration)
4. Secrets management (no hardcoded values)
5. Monitoring and alerting coverage
6. Backup/restore procedures tested
```

---

## Running an Audit

1. Pick the role closest to what you need audited.
2. Fill in the scope with exact file paths or module names.
3. Customize criteria to match your project's standards.
4. Send to AI with the relevant source files in context.
5. Review the output. Challenge any P0/P1 items you disagree with.
6. Create tickets from the gap list. P0 items block the release.
