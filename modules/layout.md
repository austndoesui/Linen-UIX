---
name: layout
description: Spacing scale, grid, hierarchy, density, bento composition, responsive behaviour and the no-box-in-box rule.
load_when: composing any screen or section; responsive work
---

# Layout

## Spacing

Scale: 4, 8, 12, 16, 24, 32, 48, 64, 96. Nothing in between. Related things sit 4 to 12 apart, groups 16 to 24, sections 48 to 96.

Rule of proximity: the space inside a group is always smaller than the space between groups. If you cannot tell groups apart without borders, the spacing is wrong.

## Surfaces

- **Spacing and hairlines first**, cards second. A settings page is rows separated by `hair` lines, not a stack of cards.
- **Never box inside box.** A card contains rows, not more cards. A tile inside a card uses a `raised` fill with no border, or no container at all.
- Radius: 6 on controls, 8 to 10 on cards and composers, 14 on large bento tiles and modals, 999 on chips and avatars only. A child's radius is never larger than its parent's.
- Borders 1px `line` for interactive edges and `hair` for dividers.

## Hierarchy

Each view has one thing to read first, one thing to do, and everything else at most two steps quieter. Check by squinting: the primary action and the title should survive blurring.

## Density

App screens are compact: 36px controls (32 small, 44 large), 14px text, 12 to 16px gaps. Marketing is airy: 96px section gaps, 16 to 18px body. Do not mix the two in one view.

## Grid

- App: sidebar 240 (64 collapsed), content max 960 to 1200 centred in settings and tables, full width in the editor.
- Marketing: 12 columns, content width 1120 to 1200, hero text 640 to 720.
- Prefer CSS grid with `auto-fit, minmax()` over breakpoints for card rows.
- Breakpoints: about 860 (tablet), 1180 (desktop). Design 390, 1024 and 1440.

## Bento

A bento is a grid of tiles with one idea each. Rules:
- 4 to 6 tiles per group. Two sizes at most per row (large and small).
- Each tile has a short title, one sentence, and one illustration or UI sketch. No tile needs a paragraph.
- Tiles share the same fill, border and padding (24 to 32). Illustrations bleed to the tile edge or sit centred, never both in one tile.
- Do not repeat one illustration idea in two tiles.

## Responsive

- Below 900px: side columns collapse into overlays or sheets, multi-column becomes one, shader panes are hidden (no WebGL on phones unless essential).
- Tap targets 44px on touch, never under 32.
- Tables become stacked rows or scroll in their own container. The page itself never scrolls sideways.
- Reorder, don't shrink: on a phone, the primary action sits where a thumb reaches.

## Safe areas and zoom

Honour `env(safe-area-inset-*)`. Layouts must survive 200% zoom and long strings (names, emails). Truncate with an ellipsis and a tooltip, not by clipping mid-glyph.
