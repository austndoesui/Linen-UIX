---
name: extending
description: How to add a module, a preset, a lint rule, a shader or an illustration pattern to Linen UIX, and the conventions that keep it consistent.
load_when: editing Linen UIX itself; creating a new preset or theme; adding rules
---

# Extending Linen UIX

## Add a module

1. Create `modules/<name>.md` (lowercase, hyphens). Frontmatter:
   ```yaml
   ---
   name: <name>            # equals the file name without .md
   description: <one sentence: what it covers>
   load_when: <when an agent should read it>
   ---
   ```
2. Keep it under about 200 lines: rules first, reasons in a clause, tables for lookups, no history. One topic per module. If it is long, split it.
3. Add a row to the module table in `SKILL.md` and, if it applies to every task, to the always-load list.
4. Run `python3 scripts/check_skill.py`.

Candidate modules not yet written: `data-viz` (charts, empty data), `email` (transactional HTML), `mobile-native` (iOS/Android patterns), `docs-site`, `i18n-rtl`, `light-shaders` (a light-ground version of each shader).

## Add a preset

1. Copy `presets/_template` to `presets/<name>`.
2. Fill `tokens.json` (see `modules/tokens-color.md` for deriving values). The template's placeholder values deliberately fail the contrast check.
3. `python3 scripts/tokens.py check presets/<name>/tokens.json` until it passes, then `build --out presets/<name>`.
4. Render `examples/sample.html` with the new `tokens.css` (change the link), run `audit_page.py` in both themes and look at it.
5. Add `presets/<name>/README.md`: mood, intended products, what to avoid. A preset changes values, not roles or rules.
6. If the mood needs different bans (fonts, icon sets), put them in `rules` in `tokens.json`.

A new **role** (say `info`) is a change to the system: add it to `REQUIRED` in `tokens.py`, to every preset and to `tokens-color.md`, in one commit.

## Add a lint rule

Add a block in `lint_design.py` under the relevant comment group: one regex, a short rule id, a severity, a message that says what to do instead. Add a bad case to `tests/bad.tsx` and confirm `tests/good.tsx` stays clean. Severity: `error` only when it is almost never a false positive. Document it in `modules/validate.md`.

## Add a shader or illustration pattern

Add the rule to `shaders.md` / `illustration.md` first (where it belongs, where it does not, what it reacts to). Ship code under `assets/<kit>/` with a README that states what was run and what wasn't. A picture that you cannot show running does not go in.

## Conventions

- Rules are imperative and checkable. Prefer a number to an adjective ("2px offset", "under 11px").
- Say why in a clause. A rule without a reason gets broken.
- Record real findings (a contrast failure, a bug) as a rule or a test, then delete the story.
- Mark untested or proposed ideas as such, in the module itself.
- Never copy another product's marks, illustrations or text. Third-party logos belong to their owners.
