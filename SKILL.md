---
name: linen-uix
description: Design system and method for building calm, specific, non-generic product UI and landing pages in dark and light themes. Covers tokens, colour, type, layout, components, flat illustration, shaders, Framer Motion, branding, app patterns, anti-slop review and validators. Use for any UI/UX design or front-end build task; not for backend work.
license: MIT
---

# Linen UIX

A modular skill for designing and building interfaces that don't look generated. It is a set of constraints plus tools to check them. Extracted from the design of a dark, amber-accented AI product (landing page, web app, brand kit, shaders, agent chat UI) and generalised into presets.

## How to use it

1. Read `modules/foundations.md` (always). It has the principles, the build order and what "done" means.
2. Pick a preset in `presets/` (default `ember`) or create one (`modules/extending.md`). Build tokens with `scripts/tokens.py`.
3. Read only the modules the task needs (table below). Do not load all of them.
4. Build. Keep every colour, size, radius and duration a token.
5. Validate with the three scripts and by looking at both themes (`modules/validate.md`). Then run the self-review in `modules/anti-slop.md`.
6. In the hand-off, say what you ran and what you could not test.

## Modules

| Read | When |
|---|---|
| `modules/foundations.md` | Always. Principles, order of work, definition of done |
| `modules/tokens-color.md` | Colour, theming, dark/light, creating a preset |
| `modules/typography.md` | Fonts and type scale |
| `modules/layout.md` | Spacing, grid, hierarchy, bento, responsive |
| `modules/components.md` | Buttons, fields, menus, tables, icons, avatars, state matrix |
| `modules/illustration.md` | Pictures, skeleton frames, product mocks, logo grids |
| `modules/shaders.md` | Any WebGL, ASCII, glow, animated background |
| `modules/motion.md` | Any animation, Framer Motion, loops, agent states, reduced motion |
| `modules/branding.md` | Logos, app icons, banners, brand-kit page |
| `modules/product-ui.md` | App screens: shell, editor, agent/chat panel, settings, auth, porting |
| `modules/landing.md` | Marketing and pricing pages |
| `modules/anti-slop.md` | Before showing anything. The tells and the self-review |
| `modules/validate.md` | Before finishing. Scripts, checks, hand-off |
| `modules/extending.md` | Changing Linen UIX itself |

Typical bundles: landing page = foundations + tokens-color + typography + layout + landing + illustration + shaders + motion + anti-slop + validate. Settings screen = foundations + tokens-color + components + product-ui + validate.

## Rules that apply to every task

1. One accent, one primary button per view. Accent fills carry `accent-ink`; thin accent things (text, links, rings) use `accent-text`.
2. No hard-coded colours, sizes or durations in components. Tokens only.
3. Dark and light are both designed and both checked. Never invert with a filter.
4. No box inside a box. Depth is lightness; shadows only on floating layers.
5. Fonts are not Inter, Geist, Roboto, Arial, Helvetica, Open Sans, Poppins or Space Grotesk unless the preset says so.
6. No gradients, glows, sparkles, emoji icons, 3D or isometric art, magnifiers, lightbulbs, rockets.
7. One icon library, one stroke width.
8. Every view has empty, loading, error, disabled and focus states.
9. Motion explains a change: tokens only, only new things animate, reduced motion respected (CSS, Motion and shaders).
10. Shaders only where `modules/shaders.md` lists; never inside the app shell, editor, chat or forms; never animate a canvas.
11. Canvas and illustration frames are skeletons: named empty boxes. Don't invent content.
12. Real copy. Never invent prices, limits, metrics, customers or integrations; list placeholders in one table.
13. Never recolour, mask or put effects on a logo.

## Tools (`scripts/`)

| Command | Does |
|---|---|
| `python3 scripts/tokens.py check presets/ember/tokens.json` | Contrast-check every token pair in both themes |
| `python3 scripts/tokens.py build presets/ember/tokens.json --out DIR` | Write `tokens.css`, `tailwind.css`, `tokens.flat.json` |
| `python3 scripts/lint_design.py SRC --preset presets/ember/tokens.json` | Lint source for the rules above |
| `uv run --with playwright python scripts/audit_page.py URL --themes dark light` | Browser audit: contrast, overflow, focus, names, console |
| `python3 scripts/check_skill.py` | Check Linen UIX's own structure |

## Assets

- `presets/ember/` and `presets/_template/`: token sources (+ generated CSS).
- `examples/`: a reference page and component CSS in both themes.
- `assets/shader-kit/`: a tested live ASCII shader (React + Motion) with its README.
