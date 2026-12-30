---
name: validate
description: How to check a design before showing it: token contrast, the source linter, the browser audit, and the manual screenshot review in both themes.
load_when: before finishing any task; when asked to review, QA or "validate" a design
---

# Validate

Three automatic checks, then your eyes. All scripts are read-only and need only Python 3 (the audit also needs Playwright).

## 1. Tokens: `scripts/tokens.py check presets/<name>/tokens.json`

Computes WCAG contrast for every pair in `contrast`, in every theme, and checks that both themes define every role. Exit 1 on any failure. `build` refuses to write files when a pair fails.

## 2. Source: `scripts/lint_design.py <paths> --preset presets/<name>/tokens.json`

Regex-based, so treat hits as strong hints. Silence one line with a comment containing `lx-allow` and a reason, or a file with `lx-ignore-file`. `--strict` fails on warnings too; `--json` for tooling.

| Rule | Level | Catches |
|---|---|---|
| `hex-literal` | error (css, html, tsx, jsx, vue, svelte); warn (svg, ts, js) | Hard-coded colour outside a custom-property definition |
| `banned-font` | error | A generic font as the first family, via CSS, `fontFamily`, Tailwind `font-[...]` or a Google Fonts URL |
| `system-font-primary` | warn | `system-ui`/`sans-serif` as the first family without a token |
| `ai-gradient` | error | Blue-violet-magenta gradients |
| `gradient-text` | error | `bg-clip-text` / `background-clip: text` |
| `tailwind-gradient` | warn | `bg-gradient-to-*`, `from-*`, `via-*` |
| `glow` | warn | Coloured `box-shadow`/`drop-shadow` with 10px+ zero offset |
| `default-palette` | warn | Tailwind default colour classes (`bg-slate-900`) |
| `transition-all` | warn | `transition: all` |
| `focus-removed` | error / warn | `outline: none` with no `focus-visible` style |
| `tiny-text` | warn | Text under 11px |
| `canvas-motion` | error | `<motion.canvas>` |
| `motion-size` | warn | `animate={{ width/height }}` |
| `raf-in-component` | warn | Own `requestAnimationFrame` |
| `still-as-image` | warn | A shader still used as an `<img>` |
| `placeholder-copy` | error (lorem) / warn (John Doe, Acme) | Placeholder copy |
| `emoji` | warn; error for sparkles | Emoji in UI strings |
| `icon-mix` | warn | More than one icon library imported |

Limits: it reads text, not rendered output; it cannot judge composition; it does not see colours built at runtime.

## 3. Page: `uv run --with playwright python scripts/audit_page.py <url|file> --themes dark light --widths 390 1024 1440 --shots out/`

Loads the page per theme and width (sets `data-theme` and emulates the OS scheme) and reports, de-duplicated across widths:

| Rule | Level | Catches |
|---|---|---|
| `contrast` | error | Computed text/background below 4.5:1 (3:1 for large text). Skips elements over gradients or images, so check those by eye |
| `overflow-x` | error | Sideways scroll |
| `img-alt` | error | Images without `alt` |
| `no-name` | error | Controls with no accessible name |
| `focus-style` | error | First 12 focusable elements show no change on keyboard focus |
| `console` | error | Console errors, failed requests |
| `tap-target` | warn | Targets under 24px |

Run `python -m playwright install chromium` once. Launch args enable software WebGL so shaders render in CI. Software WebGL is slow and not a real GPU; do not read frame rates from it.

## 4. Look at it

Open the screenshots from the audit. Do this in both themes at 390, 1024 and 1440 and tick:
- Hierarchy: title and primary action are obvious. Squint test passes.
- Surfaces step correctly (no flat grey sludge, no shadows holding cards up).
- Accent only on the primary action, links, selection and focus.
- Text on every colour is readable; nothing glares in light.
- Illustrations match the kit. Shaders are only where `shaders.md` allows and they are alive (`data-state="live"`).
- Every state exists: empty, loading, error, disabled, focus.
- Truncation, long names, 200% zoom, narrow phone.
- Reduced motion on: no loops, no shader animation.

## 5. Hand-off note

End with one honest paragraph: what you ran, what passed, and what you could not test (real GPU, Safari, Firefox, a real phone, real data, screen readers). Do not call something verified that you only inspected.

## Checking Linen UIX itself

`python3 scripts/check_skill.py` verifies the skill's own structure: frontmatter, module index, links, presets. Run it after any edit to the skill.
