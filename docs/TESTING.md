# TESTING

Only results that were actually run are recorded here.

## 2026-11-28, Phase 4
- `npm run build`: passed (routes `/` and `/_not-found`, both static).
- `tsc --noEmit` (after typegen): passed.
- `npm run lint`: passed, no warnings.
- `npx playwright test` (`tests/smoke.spec.ts`): **3 passed** (desktop 1440, tablet 768, mobile 390). Checks title, meta description, h1 visible, h1 uses DM Serif Display, paper background, no horizontal scroll, no console errors.
- Not run yet: Lighthouse, accessibility audit, contrast measurement.
