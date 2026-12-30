---
name: components
description: Buttons with weight, fields, menus, tabs, tables, avatars, icons, and the state matrix every component must cover.
load_when: building or restyling any interactive component; icon or avatar choices
---

# Components

`examples/components.css` is a working reference using only tokens. Copy from it.

## The weighted button

A face, a 1px lit top edge, and a darker band under it. On press it drops 2px and the band shrinks.

| Variant | Face | Band | Text |
|---|---|---|---|
| Default | `raised` | `hair` | `t1` |
| Primary | `accent` | `accent-band` | `accent-ink` |
| Ghost | none | none | `t2`, `hover` fill on hover |
| Danger | as default | as default | `bad` text; only the confirm step of a destructive flow gets a `bad` fill |

Sizes 32 / 36 / 44 high; radius 7 / 8 / 9. Padding 12 / 14 / 20. Label weight 600. Only the main action in a view is Primary. Loading: replace the label's leading icon with a 14px spinner, keep the width, block clicks. Never make `.btn` itself a Motion component (it would fight the CSS press); wrap it to animate it in.

## State matrix (every interactive thing)

| State | Requirement |
|---|---|
| Default | Resting look from tokens |
| Hover | One step lighter (`hover` fill or 8% mix). Never a size change |
| Focus-visible | 2px `accent-text` outline, 2px offset. Never removed (`outline: none` needs a replacement) |
| Active | 2px press on buttons; `hover` fill on rows |
| Disabled | 50% opacity, no pointer events, still readable |
| Loading | Spinner or skeleton, keeps layout size |
| Error | `bad` text and icon, message under the field, `aria-invalid` |
| Selected | `accent-wash` fill and `accent-text` label, or a 2px accent bar |

## Fields

Label above (13px, 500, `t1`), 36px input, `line` border, `app` fill (so it reads recessed on a panel), 6px radius. Hint 12px `t3` under it. Error replaces the hint. Placeholder is `t3` and never the only label. Validate on blur, not on every key. Keep the user's text on error.

## Menus, popovers, modals

The only things with shadows. `panel` fill, `line` border, 10px radius, `0 8px 24px rgb(0 0 0 / 0.32)` in dark and `0 8px 24px rgb(0 0 0 / 0.12)` in light. Menus 6px padding, 32px rows. Esc closes, focus returns to the trigger, focus is trapped in modals. Destructive modals name the thing being destroyed in the confirm button.

## Tabs and segmented controls

Underline tabs for navigation inside a page; a segmented control (raised track, `panel` thumb that slides with `layoutId`) for mode switches like Desktop/Tablet/Mobile. Selected: `t1` text; unselected `t2`. Never colour a whole tab with the accent.

## Tables and lists

No zebra stripes. `hair` row dividers, 12px vertical padding, header 12px `t3`. Numbers right-aligned in mono. Row hover `hover` fill. Empty state replaces the whole table body with a sentence and one action.

## Toasts

Bottom centre, one at a time, 4s, `raised` fill, icon + one sentence + optional action. Errors persist until dismissed.

## Icons

- **One library, one stroke width.** The ember preset uses Hugeicons Stroke Rounded at 1.5px, 16px default (14 small, 20 large). `lint_design.py` warns when two icon libraries are imported.
- Icons are `currentColor`. Never colour an icon on its own, except status.
- Icon-only buttons need `aria-label` and a tooltip.
- Do not use emoji as icons. Sparkles (✨) are banned outright: they are the most recognisable AI-slop mark.
- Brand logos (GitHub, Figma) are the exception: official marks, in brand colours, on a white or neutral tile (see `illustration.md`).

## Avatars

Prefer the user's photo; fall back to generated initials. Seed by a stable id or display name, never by email. If the generator is a remote URL (e.g. DiceBear initials), cache it, set a CSP allowance, and set `textColor` so initials pass 4.5:1 on every background colour in the palette (white initials on yellow or cyan fail).

## Copy in components

Buttons start with a verb ("Create project", "Publish"). Errors say what happened and what to do ("Name is already used. Try another."). Empty states say what goes here and offer the first step. No exclamation marks, no "Oops", no "Please".
