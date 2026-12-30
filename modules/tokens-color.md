---
name: tokens-color
description: The token roles, how dark and light themes share them, the accent rules, contrast minimums, and how to derive or change a palette.
load_when: any task that picks, changes or uses colour; creating a preset; theming
---

# Tokens and colour

## Roles (identical in every preset)

| Role | Job |
|---|---|
| `app`, `panel`, `raised`, `hover` | Page, panels and cards, raised controls and tiles, hover state. Each step is a little more prominent. |
| `line`, `hair` | Borders and control outlines (`line`); dividers inside a surface (`hair`). |
| `t1`, `t2`, `t3` | Text: headings and values; body; hints and meta. |
| `accent` | Fill for the primary button and selected states. Always carries `accent-ink` text. |
| `accent-ink` | Text and icons on an `accent` fill. |
| `accent-band` | The darker band under an accent button. |
| `accent-text` | Accent used as text, a link, a thin line, a focus ring or a selected icon. |
| `accent-wash` | Soft accent background: chips, selected rows, banners. |
| `ok`, `bad` | Success and danger. Use as text or small marks, never large fills. |

Why two accent roles: a hue that looks right as a fill is usually wrong as text. The amber `#F98C1F` is a good button face on both themes, but only 2.2:1 against a light page. Text, links, rings and thin lines use `accent-text`, which is `#FFB163` in dark and `#9A4400` in light. This is the most common theming bug, so lint and review for it.

## Files

`presets/<name>/tokens.json` is the single source. `scripts/tokens.py build` writes:
- `tokens.css`: `--lx-*` custom properties. Dark is `:root`; light is `[data-theme="light"]`, plus `prefers-color-scheme: light` when no `data-theme` is set.
- `tailwind.css`: Tailwind 4 `@theme inline` so `bg-panel`, `text-t1`, `border-line`, `bg-accent` work.
- `tokens.flat.json` for design tools or code that needs raw values.

Apply the theme by setting `data-theme` on `<html>` before first paint (a three-line inline script reading `localStorage`, else the OS setting) so the page never flashes the wrong theme.

## Depth by lightness

Dark: `app` < `panel` < `raised` < `hover`, each about 3 to 5 L* units apart. Light: reverse the logic. `panel` is the brightest (white) and `app` sits a step under it, so cards lift off the page. `raised` and `hover` go darker. Borders carry the rest. Never add a shadow to separate a card from the page.

## Minimum contrast (checked by `tokens.py`)

| Pair | Minimum |
|---|---|
| `t1` on any surface | 7:1 |
| `t2`, `t3`, `accent-text` on any surface | 4.5:1 |
| `accent-ink` on `accent` | 7:1 |
| `ok`, `bad` on `panel` | 3:1 (use with an icon or label, not colour alone) |
| `line` on `app` | 1.25:1 (a hairline, not a barrier) |

Text under 24px (or under 18.66px bold) needs 4.5:1. Disabled controls are exempt but must still be recognisable.

## Rules

- Fills use `accent`; everything thin or textual uses `accent-text`. Both never appear in one control unless it is a selected state.
- At most one `accent` fill per view.
- Status never relies on colour alone: add an icon, a word or a shape.
- Charts and data colours are a separate, small categorical set (max 6). They are not the accent.
- Pure `#000` and `#FFF` are not used for text or surfaces. Use `t1` and `panel`.
- Brand-colour logos (integrations) keep their own colours. Do not recolour them, tint them or put them in a shader.

## Deriving a new preset

1. Pick the accent first. Check it works as a button face with a dark ink (7:1). If its luminance is low, flip to a light ink and check again.
2. Build the dark greys: `app` L* about 8, `panel` 11, `raised` 16, `hover` 19. Add a faint hue shift (2 to 4% saturation) toward the accent's hue family so greys feel intentional, not default.
3. Build the light greys: `panel` white, `app` L* 96, `raised` 94, `hover` 91. Same hue shift.
4. Set `accent-text` per theme to satisfy 4.5:1 against all three surfaces. `accent-band` is the accent at about 60% lightness in dark and about 72% in light; `accent-wash` is the accent at about 20% in dark and 12% mixed into white in light.
5. Run `tokens.py check`. Fix what fails. Never lower a minimum to make a pair pass; change the colour.
6. Render `examples/sample.html` against the new tokens in both themes and look at it.
