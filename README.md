# Linen UIX

A modular AI skill for designing and building product UI that doesn't look generated. Calm, specific, dark and light.

It gives an AI coding or design agent three things: **rules** (short modules it loads on demand), **tokens** (a preset with dark and light themes, contrast-checked), and **checks** (a source linter and a browser audit it can run on its own output).

It covers: colour tokens and theming, type, layout and bento, components with states, flat skeleton illustration, restrained WebGL shaders, Framer Motion integration, branding and app icons, product UI (editor, agent chat, settings, auth), landing pages, and an anti-slop review.

> **Status.** Extracted from one real project (a dark, amber product). The rules and scripts were run on that material. The light theme is contrast-tested and shown in a reference page, but has not been used in a shipped product. The shader kit was run in headless Chromium with software WebGL only. See "What is and isn't tested".

## Install

The skill is a folder with `SKILL.md` at its root (the common "Agent Skills" layout). Put the folder where your agent reads skills:

| Agent | Where |
|---|---|
| Claude Code | `~/.claude/skills/linen-uix/` (or `.claude/skills/linen-uix/` in a project) |
| Others | Any skills folder, or point the agent at `SKILL.md` and tell it to read modules on demand |
| Cursor / Cline / similar | Add `SKILL.md` as a rule file; keep `modules/` next to it |

No install step. Python 3.9+ for the scripts. The browser audit needs `uv run --with playwright …` and `python -m playwright install chromium` once.

## Layout

```
SKILL.md              router: how to use, module index, the 13 core rules
modules/              14 modules, each with frontmatter (name, description, load_when)
presets/ember/        tokens.json (source) + generated tokens.css, tailwind.css
presets/_template/    blank preset (fails contrast on purpose until filled in)
scripts/              tokens.py, lint_design.py, audit_page.py, check_skill.py
examples/             reference page + component CSS, dark and light
assets/shader-kit/    tested live ASCII shader (React + Motion)
tests/                bad.tsx / good.tsx / bad.html fixtures for the checks
```

## Quick start

```bash
python3 scripts/tokens.py check presets/ember/tokens.json          # contrast, both themes
python3 scripts/tokens.py build presets/ember/tokens.json --out ./src/styles
python3 scripts/lint_design.py ./src --preset presets/ember/tokens.json
uv run --with playwright python scripts/audit_page.py http://localhost:5173 --themes dark light
```

Then tell your agent: "Use linen-uix. Preset ember. Build the pricing page." It reads `SKILL.md`, then the modules that apply.

## Make it yours

Copy `presets/_template`, fill the colours, run `tokens.py check` until it passes. A preset changes values, not roles or rules. Add modules and lint rules by following `modules/extending.md`.

## What is and isn't tested

| Tested | Not tested |
|---|---|
| `tokens.py`: ember passes all 32 pairs; the template fails as intended | Other Python versions than 3.14 |
| `lint_design.py`: flags every case in `tests/bad.tsx`, nothing in `tests/good.tsx`, `examples/` and the shader kit | False-positive rate on large codebases |
| `audit_page.py`: clean on `examples/sample.html` (dark, light; 390, 1024, 1440); flags every defect in `tests/bad.html` | Safari, Firefox, screen readers, real devices |
| Shader kit: live in a Vite + React 19 + Motion 12 test page, frames changing, `tsc` clean | Real GPU, reduced-motion path, your router |
| `tailwind.css`: compiled with Tailwind 4.3 CLI; `bg-panel`, `text-accent-ink`, `rounded-m`, `font-mono` resolve to `var(--lx-*)` | Tailwind 3 |
| `check_skill.py`: structure, links, presets; fails on a renamed module, broken link, unknown role | A model's behaviour with the skill: no agent evaluation was run |

## Credits and licence

MIT (see `LICENSE`). Fonts named in presets (Figtree, JetBrains Mono) are OFL. Brand logos you may add belong to their owners.
