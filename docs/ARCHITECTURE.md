# ARCHITECTURE

## Stack (installed 2026-11-28)
- Next.js 16.4 App Router (Turbopack), React 19.3, React Compiler on (`next.config.ts`).
- TypeScript 5.9, strict mode. Path alias `@/*` → `src/*`.
- Tailwind CSS 4.3, configured in CSS (`src/app/globals.css`), no `tailwind.config`.
- Playwright 1.65 for browser tests. ESLint 9 with `eslint-config-next`.
- No database, auth or backend. Every route is statically prerendered.

## Layout
```
src/app/layout.tsx     root layout: fonts (next/font), site-wide metadata
src/app/page.tsx       homepage; sections inline (each appears once)
src/app/globals.css    Notebook design tokens (@theme) and base styles
src/data/*.ts          typed content: profile, projects, experience (+education), skills
src/lib/site.ts        absolute site URL for metadata
tests/                 Playwright specs
public/images/projects own screenshots
src/components/layout/Header.tsx, MobileMenu.tsx (the only Client Component)
src/components/projects/ProjectFeature.tsx   Figma "ProjectInfo" + Figure, alternating rows
src/components/ui/Figure.tsx (Figma "Figure (Tilt)" + "Tape"), Note.tsx (Figma "Note")
```
Icons are two inline SVGs in MobileMenu; add lucide-react when more icons are needed.

## Design tokens
Defined once in `globals.css` under `@theme`. Tailwind turns each `--color-*` into utilities (`bg-paper`, `text-pen`, `text-ink-muted`), and `--font-*` into `font-sans`, `font-serif`, `font-hand`. Custom utilities: `ruled` (notebook lines) and `highlight` (marker behind text).

| Token | Value | Use |
|---|---|---|
| paper | `#F6F1E4` | page background |
| card | `#FFFDF6` | experience card |
| ink | `#2B2A33` | body text |
| ink-muted | `#4B4958` | stack lists, secondary text |
| pen | `#2B4C9B` | links, handwritten notes, focus ring |
| pen-dark | `#16306E` | link hover |
| marker | `#F5D84A` | headline highlight |
| tape | marker at 65% | tape strips on screenshots |
| rule | pen at 12% | ruled lines |
| line | ink at 18% | print border |

Fonts: DM Serif Display (headings), DM Sans 400/500 (body), Caveat 500/600 (margin notes). All self-hosted by `next/font`.

**Source:** the approved Notebook preview. The Figma variables could not be read in this session (Figma MCP Starter-plan call limit), so the values still need a cross-check against the Figma Primitives/Color/Spacing collections. Spacing uses Tailwind's default 4px scale until then.

## Metadata
`metadataBase` comes from `src/lib/site.ts`: Vercel's `VERCEL_PROJECT_PRODUCTION_URL` in production, `http://localhost:3000` locally. The root layout sets the title template (`%s | Suhaib Malam`), description, canonical and Open Graph. Sitemap, robots and the OG image come in Phase 10.

## Commands
- `npm run dev`: dev server
- `npm run build`: production build
- `npm run typecheck`: generates Next route types, then `tsc --noEmit`
- `npm run lint`
- `npm test`: Playwright (builds and starts production server automatically)
