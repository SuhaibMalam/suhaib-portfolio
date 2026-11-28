# TESTING

Only results that were actually run are recorded here.

## 2026-11-28, Phase 4
- `npm run build`: passed (routes `/` and `/_not-found`, both static).
- `tsc --noEmit` (after typegen): passed.
- `npm run lint`: passed, no warnings.
- `npx playwright test` (`tests/smoke.spec.ts`): **3 passed** (desktop 1440, tablet 768, mobile 390). Checks title, meta description, h1 visible, h1 uses DM Serif Display, paper background, no horizontal scroll, no console errors.
- Not run yet: Lighthouse, accessibility audit, contrast measurement.

## 2026-11-28, Phase 5 (homepage)
- `npm run typecheck`, `npm run lint`, `npm run build`: passed.
- `npx playwright test`: **10 passed, 2 skipped** (the mobile-menu test skips on desktop and tablet by design). Covers: title/meta, fonts, background, no horizontal scroll, no console errors, nav anchors resolve (desktop and mobile menu), mobile menu opens and closes on link click and Escape, both screenshots load.
- Visual check: full-page screenshots at 1440, 768 and 390 reviewed by eye. Found and fixed: flipped Library row put the screenshot in the narrow column.
- Not compared with the Figma frames: the Figma MCP was unavailable. Not run: Lighthouse, axe, contrast.
