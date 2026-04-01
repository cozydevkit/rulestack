---
name: Performance Rules
category: quality
version: 0.1.0
author: CozyDevKit
---

# Performance Rules

Every line of code has a performance cost. These rules define the budgets and patterns that keep the application fast.

## Core Web Vitals Targets

| Metric | Target | Measure |
|--------|--------|---------|
| LCP (Largest Contentful Paint) | ≤ 2.5s | Time until largest visible element renders |
| INP (Interaction to Next Paint) | ≤ 200ms | Delay between user interaction and visual response |
| CLS (Cumulative Layout Shift) | ≤ 0.1 | Visual stability score (lower is better) |

- Measure in the field (Real User Monitoring), not just lab tools.
- Test on mid-range mobile devices, not developer machines.
- CLS: set explicit width/height on images and embeds. Reserve space for async content.

## Bundle Size Budgets

| Asset | Budget (gzipped) |
|-------|-------------------|
| Initial JS bundle | < 250 KB |
| Initial CSS | < 50 KB |
| Per-route lazy chunk | < 100 KB |
| Total transfer (initial) | < 500 KB |
| Individual image | < 200 KB |

- CI must fail if initial bundle exceeds budget.
- Review any dependency adding > 20 KB gzipped.
- Use `source-map-explorer` or `webpack-bundle-analyzer` to audit bundle content.

## Image Optimization

- Use modern formats: WebP (with JPEG fallback) or AVIF.
- Serve responsive sizes via `srcset` and `sizes` attributes.
- Lazy load images below the fold: `loading="lazy"`.
- Set explicit `width` and `height` to prevent CLS.
- Icons: use SVG inline or icon font. Never PNG for icons.
- Compress all images in the build pipeline. Target: 80% quality for photos.

## Lazy Loading Strategy

- **Routes:** every feature route is lazy loaded. Only the shell and auth module are eager.
- **Components:** heavy components (charts, maps, editors) loaded on demand.
- **Images:** `loading="lazy"` on anything below the first viewport.
- **Data:** paginate or virtualize lists > 50 items. Never load unbounded data.
- **Third-party scripts:** load analytics and tracking scripts with `defer` or dynamically after interaction.

## Caching Layers

```
Browser cache (static assets)  -> Cache-Control: max-age=31536000, immutable (hashed filenames)
Service worker (optional)      -> Cache API for offline support
CDN (static + API responses)   -> Cache public GET responses, vary by auth
Application cache (in-memory)  -> Lookup tables, config, user preferences (TTL: 5 min)
Database query cache            -> Materialized views or Redis for expensive aggregations
```

- Cache-bust with content hashes in filenames, never query strings.
- API responses: cache only GET requests. Include `Vary: Authorization` if user-specific.
- Invalidate proactively on write, not on TTL expiry, for user-facing data.

## Memory Leak Prevention

- [ ] **Unsubscribe** from all observables on component destroy (`takeUntilDestroyed()`, `async` pipe, `DestroyRef`).
- [ ] **Remove event listeners** added with `addEventListener` in `ngOnDestroy` or equivalent.
- [ ] **Clear intervals/timeouts** in cleanup lifecycle hooks.
- [ ] **Detach change detectors** if manually attached.
- [ ] **Weak references** for caches that should not prevent garbage collection.
- [ ] **Profile regularly:** Chrome DevTools Memory tab. Take heap snapshots before and after navigation. Objects should not grow.

## Backend Performance

- `async/await` on all I/O. Never `.Result` or `.Wait()`.
- `AsNoTracking()` on all read-only EF Core queries.
- Use `Select()` projection to fetch only needed columns.
- Prevent N+1: use `Include()` or batch queries. Enable EF Core query logging in dev.
- Connection pooling: use framework defaults. Monitor pool exhaustion.
- Pagination: enforce `pageSize` maximum (100). Default to 25.
- Response compression: GZip/Brotli middleware enabled.

## Performance Checklist

Before shipping:

- [ ] Core Web Vitals meet targets (LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1)
- [ ] Initial bundle under 250 KB gzipped
- [ ] Images optimized and lazy loaded
- [ ] Feature routes lazy loaded
- [ ] No memory leaks (profiled with DevTools)
- [ ] No N+1 queries (verified with query logging)
- [ ] API responses paginated with enforced limits
