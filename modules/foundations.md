---
name: foundations
description: The ten principles, the build order and the definition of done. Read first on every task.
load_when: always
---

# Foundations

Linen UIX makes interfaces that feel calm, specific and finished. It is a system of constraints: few colours, few type sizes, one accent, real states, restrained motion. Most "AI-looking" output comes from too many choices made with no rule. Remove the choices.

## Ten principles

1. **Content first.** Spacing and hairline dividers before cards. Never put a box inside a box.
2. **One accent.** It marks the primary action, links, selection and focus. One primary button per view.
3. **Depth is lightness.** Surfaces get lighter as they rise. Shadows are for floating things only (menus, popovers, modals).
4. **Weight where you press.** Buttons have a face and a darker band underneath. They move 2px on press. Nothing else on the page pretends to be 3D.
5. **One icon set, one stroke.** Never mix libraries. No emoji as icons.
6. **Tokens, not values.** Every colour, size, radius and duration comes from a token. A hard-coded hex in a component is a bug.
7. **Both themes from day one.** Dark and light are two value sets of the same roles. Never invert by filter.
8. **Every view has states.** Empty, loading, error, disabled, focus. A screen without them is a sketch.
9. **Motion explains a change.** It never decorates. Respect reduced motion, in CSS, in Motion and in shaders.
10. **Real copy.** Short, plain, specific. Real labels and plausible data. No lorem, no "Acme".

## Build order

1. **Brief.** Product, audience, one-sentence mood, theme support. If a preset fits, use it (`presets/`). Otherwise create one (`modules/extending.md`).
2. **Tokens.** Run `scripts/tokens.py check` then `build`. Nothing is styled before tokens exist.
3. **Shell and layout.** Navigation, page frame, grid. See `layout.md` and `product-ui.md` or `landing.md`.
4. **Primitives.** Buttons, fields, menus, tabs, tables, with all states (`components.md`).
5. **Pages.** Each with empty, loading and error states.
6. **Illustration and shaders**, only where a section needs them (`illustration.md`, `shaders.md`).
7. **Motion** last (`motion.md`).
8. **Validate** (`validate.md`). Fix what it finds. Look at screenshots in both themes.

## Done means

- `lint_design.py` reports no errors. `audit_page.py` reports no errors at 390, 1024 and 1440 in both themes.
- You looked at screenshots of every view in dark and light, not only the one you built in.
- You can name, for each screen, its single primary action.
- Reduced motion shows finished pictures and no loops.
- Anything you could not test is stated plainly in the hand-off.

## When the brief conflicts with a rule

Say so once, with the reason and your pick, then do what the person decides. The rules are defaults that produce good work, not a veto.
