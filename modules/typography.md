---
name: typography
description: Font choice, the type scale, weights, numerals, and the ban on default-looking fonts.
load_when: choosing fonts; any text-heavy screen; headline or display work
---

# Typography

## Choosing

- **Two families**: one sans for words, one mono for code, numbers in tables, IDs, prices and small labels.
- **Not the defaults.** Inter, Roboto, Arial, Helvetica, Open Sans, Geist, Poppins and Space Grotesk are on the generic list (`rules.banned_fonts` in a preset; `lint_design.py` flags them). Reason: they are everywhere, so a page set in them reads as unconsidered. Pick a face with some character that stays quiet at 13 to 14px. The ember preset uses **Figtree** (friendly geometric, good small sizes) and **JetBrains Mono**.
- **Test at the real sizes.** A face that looks great at 64px can fall apart at 13px. Judge it in a table row and in a button.
- **Self-host** the files (woff2, variable where possible), `font-display: swap`, preload the sans. Always list system fallbacks in the stack.
- **Licence.** Only fonts with an open licence (OFL) for an open-source or public kit.

## Scale

| Token | Size / line | Use |
|---|---|---|
| `xs` | 12 / 16 | Hints, meta, table headers, chips |
| `sm` | 13 / 20 | Secondary UI, labels, buttons (small) |
| `md` | 14 / 22 | Default UI text |
| `lg` | 16 / 24 | Lead text, large controls |
| `xl` | 24 / 30 | Page and section titles in the app |
| `display` | 32 / 38 app, 56 to 72 marketing | Hero and landing headlines |

Weights: 400 body, 500 labels and controls, 600 headings and buttons. No 700+ in the app. Marketing headlines may use 600 with tight tracking (`-0.03em` to `-0.04em`).

## Rules

- Headings get negative tracking (`-0.02em` and tighter as they grow). Body text stays at roughly `-0.005em`. All-caps labels get positive tracking (`0.06em`) and appear rarely.
- Line length 60 to 75 characters for prose. Cap with `max-width: 65ch`.
- Numbers in tables, prices, counters and code use the mono face, or `font-variant-numeric: tabular-nums` so columns align.
- Hierarchy comes from size, weight and the three text greys (`t1` to `t3`). Never from many colours.
- Minimum 11px anywhere, 12px for anything read rather than glanced at. Never scale type with viewport units alone; use `clamp()`.
- One display moment per page. If three things are loud, nothing is.
- Do not put text over a shader's bright area. See `shaders.md`.
- Canvas and WebGL text does not wait for web fonts. Wait for `document.fonts.load()` before the first draw.
