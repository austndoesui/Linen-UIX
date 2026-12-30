# ember

Warm amber on neutral greys, dark first, with a full light theme. This is the look Linen UIX was extracted from (a dark SaaS product with a gpui.rs-style layout).

- **Mood**: calm, technical, a little warm. One amber accent.
- **Fonts**: Figtree (sans), JetBrains Mono (mono). Both OFL.
- **Themes**: dark is `:root`. Light is `[data-theme="light"]`, and follows the OS when no attribute is set.
- **Verified**: every pair in `tokens.json` meets its contrast minimum (`python3 scripts/tokens.py check presets/ember/tokens.json`), and `examples/sample.html` passes the browser audit in both themes.
- **Not verified**: the light theme has not been used in a shipped product. The original product is dark-only. Treat the light values as a tested proposal.
- **Not for**: products that need a cool or neutral accent. Make a new preset instead.

Files: `tokens.json` (source), `tokens.css`, `tailwind.css`, `tokens.flat.json` (generated; do not edit).
