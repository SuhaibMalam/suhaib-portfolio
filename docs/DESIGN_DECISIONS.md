# DESIGN DECISIONS

## Status: CHOSEN, round 2 direction 4 "Notebook" (Suhaib, 2026-11-28)

Round 1 options (A to D) are superseded; see "Round 2" below for the chosen one. Phase 3 (Figma) builds Notebook.

## (Round 1 status, superseded) AWAITING SUHAIB'S CHOICE

Four directions are proposed below. My recommendation is B (Editorial Light), but nothing is chosen until Suhaib says so. Phase 3 (Figma) starts after the choice. The Figma file already exists (https://www.figma.com/design/QLaL8kfpZbVnEnsI6yzoul) but is still empty.

## References (Phase 2)

Reachability verified on 2026-11-28 (all returned HTTP 200). The style notes are my own observations from general familiarity with these sites, not a fresh audit. Open each before relying on a note.

| # | Site | What to learn from it |
|---|---|---|
| 1 | brittanychiang.com | Clear single-column developer portfolio; strong hierarchy, project list with tech tags |
| 2 | leerob.com | Minimal text-first layout; typography does all the work |
| 3 | rauno.me | Restrained, detail-driven interface craft |
| 4 | joshwcomeau.com | Warm personality, playful but readable; long-form content |
| 5 | paco.me | Very sparse; shows how little a portfolio needs |
| 6 | delba.dev | Clean project presentation |
| 7 | emilkowal.ski | Motion and polish as the differentiator |
| 8 | cassie.codes | Illustrated, personal, distinctly not a template |
| 9 | sarahdayan.dev | Professional, content-led developer profile |
| 10 | bruno-simon.com | Experimental extreme (3D). Useful as a limit, not a model |
| 11 | jhey.dev | Interactive demos as the portfolio |
| 12 | lynnandtonic.com | Hand-made personality, strong visual identity |

### Measured data from six of these sites (scraped 2026-11-28 with Firecrawl branding extraction)

Values are automated extraction, so treat them as indicative. Confidence ranged from 0.32 (Brittany Chiang) to 0.99 (Emil Kowalski).

| Site | Mode | Background | Text | Accent | Typeface | Corners |
|---|---|---|---|---|---|---|
| brittanychiang.com | dark | `#1A1A1A` | slate `#94A3B8` | amber `#EAB308` | Inter | 0 |
| leerob.com | light | `#FFFFFF` | `#282828` | pale blue `#98C0FF` | Iowan Old Style / Georgia (serif) | 0-3px |
| joshwcomeau.com | light | `#FFFFFF` | `#0A0C10` | indigo `#4242FA` | Wotfard (custom sans) | 4px |
| sarahdayan.dev | dark | `#151515` | `#FFFFFF` | cream `#F5F0E6` | Sohne, 80px H1 | 0 |
| emilkowal.ski | light | `#FDFDFC` | `#21201C` | blue `#005FF2` | sans, 14px body | 6-12px |
| delba.dev | light | `#FAFAF9` | `#292524` | none (black) | Fraunces (serif), 30px H1 | 0 |

Patterns across all six:
- One accent colour at most, and often none. No gradients.
- Neutrals are warm near-white (`#FAFAF9`, `#FDFDFC`) or near-black (`#151515`, `#1A1A1A`), not pure.
- Corners are square or barely rounded.
- One typeface family per site. The two serif sites (Lee Robinson, Delba) are both light.
- Sarah Dayan's 80px headline shows how much a single oversized line can carry.
- Personality tags came back as "minimalist, low energy" for five of the six.

Takeaway: the portfolios that read as non-templated have one strong typographic idea, real content and a few considered details. None rely on gradients or generic card grids.

## Four directions

All four share the same content and structure (header, hero, featured Recipe Tracker, selected projects, experience, skills, education, about, contact). Only the visual language differs.

| | A. Editorial Dark | B. Editorial Light | C. Technical / Interactive | D. Experimental / Modern |
|---|---|---|---|---|
| Background | `#0E0F11` | `#F3EFE6` paper | `#0B1020` | `#F2F2EE` |
| Text | `#ECE8E1` | `#14130F` ink | `#D7DEEE` | `#111111` |
| Accent | `#E8A33D` amber | `#2A47D6` cobalt | `#5EEAD4` teal | `#FF4D2E` vermilion |
| Headings | Instrument Serif | Instrument Serif | JetBrains Mono | Space Grotesk |
| Body | Inter | Inter | Inter | Inter |
| Layout | Wide serif headlines, generous space | Same, paper feel, ruled lines | Terminal/code motifs, grid | Oversized type, hard grid |
| Hero | Big name, one-line role | Big name, one-line role | Command-line style intro | Name set huge, cropped |
| Projects | Large screenshots, alternating rows | Large screenshots on tinted panels, ruled list | Cards with stack badges | Full-bleed image blocks |
| Nav | Top bar | Top bar | Top bar plus `/` command hint | Fixed side index |
| Motion | Soft fades | Soft fades, underline reveals | Typing and hover effects | Large transitions |
| Mobile | Single column | Single column | Single column, mono scales down | Grid collapses, type clamps |
| Risk | Common "dark dev portfolio" look | Less common for developers | Easy to look gimmicky | Hard to keep accessible |

All fonts are Google Fonts and were confirmed available in Figma (Instrument Serif, Inter, JetBrains Mono, Space Grotesk). Contrast ratios of the accent colours have **not** been measured yet.

## Recommendation: B, adjusted using the measured data

Keep B (Editorial Light) with these changes: paper background cooled slightly toward `#F8F5EE` (the references use near-white, and `#F3EFE6` is yellower than any of them), square corners, a single cobalt accent, and an oversized one-line headline (72 to 80px) in the Sarah Dayan manner.

- The two featured projects are light UIs, so their screenshots sit better on paper than on dark.
- Recruiters skim on laptops in daylight, and light high-contrast text is the safer read.
- Dark developer portfolios are the default. Paper plus a serif headline is a deliberate departure.
- It doesn't reuse the Recipe Tracker's terracotta and Fraunces, so the portfolio has its own identity.

## Round 2: four layout directions (2026-11-28)

Suhaib found round 1 generic ("looks very AI"): it was one template in four colour schemes. Round 2 changes the layout and voice, not just the palette. Private canvas: https://claude.ai/artifact/4NXHNnBiAyBPoyF9aAg8jM (owner-only until shared).

| Board | Idea | Fonts | Colours |
|---|---|---|---|
| 1. Letter | First-person page, narrow column, screenshots as figures, no cards | Newsreader, Inter | paper `#FBF9F4`, ink `#231F1A`, green links `#1F5A4A` |
| 2. Index | Dark table of contents, projects as numbered rows | Instrument Sans, JetBrains Mono | `#141311`, `#E9E4DA`, orange `#F2764A` |
| 3. Poster | Oversized type, solid colour panels, hard offset shadows | Bricolage Grotesque, Inter | bone `#EFEBE3`, ink `#171512`, red `#E2411F`, blue `#2B3FD1` |
| 4. Notebook | Taped-print screenshots, handwritten margin notes, marker highlight | DM Serif Display, DM Sans, Caveat | paper `#F6F1E4`, pen blue `#2B4C9B`, marker `#F5D84A` |

All copy uses only facts from `CONTENT_INVENTORY.md`. Phone number is shown (owner decision). Not yet checked: rendering at phone width, and contrast of every text pair.

## Rules that apply to any direction

- No stock or generated imagery. Only real screenshots from the projects.
- No gradients as decoration, no emoji, no generic icon grids.
- Headline positioning: Full-Stack JavaScript Developer. No .NET wording anywhere.
- Copy comes from `docs/CONTENT_INVENTORY.md` only.
