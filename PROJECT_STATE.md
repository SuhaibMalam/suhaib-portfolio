# PROJECT_STATE

## Decisions (confirmed by Suhaib, 2026-11-28)
- Office Meeting Management System: INCLUDE, lowest prominence, factual past project, no .NET branding in headings/skills.
- Phone +91 9998875762: SHOW publicly.
- Workflow: phase by phase, Suhaib reviews each phase.
- Design direction: Notebook. Figma approved: https://www.figma.com/design/QLaL8kfpZbVnEnsI6yzoul
- Recipe Tracker local repo: C:\Users\Suhaib\Projects\recipie-tracker-next (confirmed by Suhaib).

## Completed
- Phase 4 (architecture), 2026-11-28, Stage 2 (VS Code terminal). **Awaiting Suhaib's review.**
  - Next.js 16.4 + React 19.3 + TypeScript (strict) + Tailwind 4.3, scaffolded with create-next-app and merged into the repo (Playwright kept).
  - Notebook tokens in `src/app/globals.css`; fonts via next/font; root metadata (title template, description, canonical, OG) in `src/app/layout.tsx`.
  - Typed data: `src/data/{profile,projects,experience,skills}.ts` (education lives in experience.ts), verified facts only.
  - `playwright.config.ts` (1440/768/390) + `tests/smoke.spec.ts`: 3 passed. Build, typecheck and lint passed. See docs/TESTING.md.
  - Placeholder homepage only. Real sections are Phase 5.
- Phase 3 (Figma) approved. Phase 2 Notebook chosen. Phase 1 content inventory. Phase 0 setup.

## Outstanding
- **Token cross-check:** tokens came from the approved Notebook preview, because the Figma MCP hit its Starter-plan call limit. Compare against the Figma variables (Primitives 11, Color 11, Spacing 10) when calls are available, or Suhaib can paste/export them. Spacing currently uses Tailwind's default scale.
- Resume: no updated resume exists (Suhaib, 2026-11-28). Source is the old `library-remake/Suhaib_Malam_Resume.docx`. It cannot go on the site as-is (".NET Core" headline, Recipe Tracker "In Progress"). Plan for Phase 7: make a corrected copy (headline, Recipe status, .NET out of skills, nothing else changed), Suhaib approves it, then export it to `public/resume/`.
- Phase 1 open items: see section 8 of docs/CONTENT_INVENTORY.md (demo-account link, Accountibility-Pact, stale Recipe PROJECT_STATE).
- Screenshot alt text is generic (screen names only). Write proper alt text after viewing each image in Phase 5.
- Figma gaps for later: hover/focus designs beyond NavLink, case-study page designs (Phase 6), contrast not measured.
- Resume reminders: Recipe Tracker is completed; headline must not say ".NET Core".

## Next
- Suhaib reviews Phase 4 (run `npm run dev`, open http://localhost:3000).
- Then Phase 5: homepage sections (nav, hero, featured Recipe Tracker, selected projects, experience, skills, education, about, contact, footer), built from the Figma Desktop/Tablet/Mobile frames, compared with browser screenshots.
