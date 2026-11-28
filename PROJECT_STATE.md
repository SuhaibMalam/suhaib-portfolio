# PROJECT_STATE

## Decisions (confirmed by Suhaib, 2026-11-28)
- Office Meeting Management System: INCLUDE, lowest prominence, factual past project, no .NET branding in headings/skills.
- Phone +91 9998875762: SHOW publicly.
- Workflow: phase by phase, Suhaib reviews each phase.
- Design direction: Notebook. Figma approved: https://www.figma.com/design/QLaL8kfpZbVnEnsI6yzoul
- Recipe Tracker local repo: C:\Users\Suhaib\Projects\recipie-tracker-next (confirmed by Suhaib).

## Completed
- Phase 5 (homepage), 2026-11-28. **Awaiting Suhaib's review.** All sections built from the approved Notebook preview and the Figma component list. 10 Playwright tests pass (see docs/TESTING.md). No case-study links yet (Phase 6), no resume link yet (Phase 7).
- Phase 4 (architecture), 2026-11-28, Stage 2 (VS Code terminal). Reviewed and pushed.
  - Next.js 16.4 + React 19.3 + TypeScript (strict) + Tailwind 4.3, scaffolded with create-next-app and merged into the repo (Playwright kept).
  - Notebook tokens in `src/app/globals.css`; fonts via next/font; root metadata (title template, description, canonical, OG) in `src/app/layout.tsx`.
  - Typed data: `src/data/{profile,projects,experience,skills}.ts` (education lives in experience.ts), verified facts only.
  - `playwright.config.ts` (1440/768/390) + `tests/smoke.spec.ts`: 3 passed. Build, typecheck and lint passed. See docs/TESTING.md.
  - Placeholder homepage only. Real sections are Phase 5.
- Phase 3 (Figma) approved. Phase 2 Notebook chosen. Phase 1 content inventory. Phase 0 setup.

## Outstanding
- **Token cross-check:** tokens came from the approved Notebook preview, because the Figma MCP hit its Starter-plan call limit. Compare against the Figma variables (Primitives 11, Color 11, Spacing 10) when calls are available, or Suhaib can paste/export them. Spacing currently uses Tailwind's default scale.
- Resume: Suhaib added `Suhaib_Malam_General_Resume_Updated.docx` (repo root, untracked). No .NET, no "In Progress". Before publishing in Phase 7, raised with Suhaib: Library bullet says "controllers" (repo has none), Recipe bullet says "nutrition-data integration" (no external nutrition API found), Recipe has no demo/repo link. Export to PDF with Word into `public/resume/` once Suhaib decides.
- Phase 1 open items: see section 8 of docs/CONTENT_INVENTORY.md (demo-account link, Accountibility-Pact, stale Recipe PROJECT_STATE).
- Alt text: dashboard/overview screenshots have descriptive alt text; the other six are generic and unused until Phase 6.
- Figma comparison: Phase 5 was built without seeing the Figma frames (MCP unavailable). Suhaib to export Desktop 1440 / Tablet 768 / Mobile 390 as PNG, or retry the MCP, then compare.
- Both screenshots include a browser scrollbar on the right edge. Crop or re-capture if it bothers you.
- Figma gaps for later: hover/focus designs beyond NavLink, case-study page designs (Phase 6), contrast not measured.
- Resume reminders: Recipe Tracker is completed; headline must not say ".NET Core".

## Next
- Suhaib reviews the homepage (`npm run dev`, http://localhost:3000) and the copy (hero, section labels, about).
- Then Phase 6 (short): three case-study pages at /projects/[slug], linked from each project row. Then deploy (lean live version).
