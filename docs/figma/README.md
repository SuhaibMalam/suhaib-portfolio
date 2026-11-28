# Figma design: offline reference

Source file: https://www.figma.com/design/QLaL8kfpZbVnEnsI6yzoul (approved 2026-11-28).
Use this folder when Figma or the Figma MCP is not available (Starter plan MCP limit).

## Files
| File | Content | Origin |
|---|---|---|
| `frames/desktop-1440.png` | Homepage, 1440 × 2066 | cropped from `pics/Suhaib Malam_ Personal Portfolio (1).png` |
| `frames/tablet-768.png` | Homepage, 768 × 2750 | same |
| `frames/mobile-390.png` | Homepage, 390 × 2616 | same |
| `frames/foundations-components.png` | Page 00: colours, type, spacing, components | `pics/Suhaib Malam_ Personal Portfolio.png` |

All exports are 1x, so 1 image pixel = 1 CSS pixel. `pics/` holds Suhaib's original exports. `pics/Suhaib Malam_ Personal Portfolio(2).png` is a second export of page 00 (identical apart from one anti-aliased pixel row). Page `02 Explorations + Prototype` has not been exported.

## Colour variables (sampled from the swatches, exact)
| Figma variable | Hex | CSS token (`globals.css`) |
|---|---|---|
| bg/page | `#F6F1E4` | `paper` |
| bg/card | `#FFFDF6` | `card` |
| bg/figure | `#FFFFFF` | `bg-white` on screenshots |
| text/primary | `#2B2A33` | `ink` |
| text/secondary | `#4B4958` | `ink-muted` |
| text/accent | `#2B4C9B` | `pen` |
| text/accent-hover | `#16306E` | `pen-dark` |
| accent/marker | `#F5D84A` | `marker` |
| accent/tape | `#F5E080` | `tape` |
| border/default | `#D2CEC4` | `line` |
| border/rule | `#DDDDDB` | `rule` (not used on the homepage) |

## Type
DM Serif Display (headings), DM Sans (body, UI), Caveat (handwritten notes). Measured from the frames:

| Role | Desktop 1440 | Tablet 768 | Mobile 390 |
|---|---|---|---|
| H1 hero | 84px, lh 1.02 | 60px | 36px |
| Project title | 44px, lh 1.05 | 36px | ~30px |
| Contact heading | 42px, lh 1.1 | 42px | 28px |
| Experience title | 30px | 30px | 26px |
| Hero intro | 21px, lh 1.6 | 21px | 18px |
| Body | 18px, lh 1.6 | 18px | 18px |
| Contact links | 19px, lh 1.8 | 19px | 19px |
| Small (stack list) | 14px | 14px | 14px |
| Nav | 15px | 15px | 15px ("Menu") |
| Note (Caveat 600) | 26px | 26px | 26px |

## Spacing scale
4, 8, 12, 16, 24, 32, 48, 72, 96, 120 (px). Tailwind's 4px scale covers all of them (`gap-18` = 72).

## Layout (measured)
- Page side margin: 128 at 1440, 48 at 768, 24 at 390. Code: `max-w-320 px-12` / `px-6`.
- Header: name left, nav right (Work, Experience, Contact; 28px gap). Text top at y≈39. Mobile: text button "Menu".
- Hero h1 two lines at 1440; "full-stack JavaScript" never breaks. Marker band covers about 1em of the line (y 251–336 at 84px).
- Projects, desktop: screenshot 560 + gap 72 + text 440, alternating sides; screenshots tilted (≈ −1.2° / +1°) with tape. 96px between rows.
- Projects, tablet and mobile: one column, screenshot on top, no tilt.
- Links "Live demo · Source": underlined. Stack list comma-separated.
- Experience card: max 760 wide, 1px `border/default`, `bg/card`, padding 32 (desktop). Contains note "before these", title, then one paragraph starting with the dates.
- Contact: heading, then email, phone, "GitHub · LinkedIn". Contact links are not underlined.
- No ruled lines on the paper. No footer, about, skills or education in the frames; the site adds them (CLAUDE.md Phase 5 list) in the same style.

## Not in the exports
Hover/focus states beyond the nav link, the mobile menu's open state (prototype page), case-study pages, motion.

`scripts/figma-export.mjs` re-exports frames and the full node tree through the Figma REST API if a `FIGMA_TOKEN` is ever set (not subject to the MCP limit). It has not been run.
