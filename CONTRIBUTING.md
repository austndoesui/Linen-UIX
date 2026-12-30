# Contributing

Linen UIX grows by adding modules, presets, lint rules and kits. Read `modules/extending.md` first. It has the steps and conventions.

Before opening a pull request:

1. `python3 scripts/check_skill.py` passes.
2. For a new rule: a bad case in `tests/bad.tsx`, and `tests/good.tsx` still reports nothing.
3. For a new preset: `tokens.py check` passes and `examples/sample.html` passes `audit_page.py` in both themes.
4. Anything you could not test is written in the module or README that ships it.
5. No third-party logos, illustrations or copied text. Fonts must have an open licence.
