---
name: illustration
description: The flat custom-illustration kit (skeleton frames, hairlines, two greys and one accent), UI mock rules, and what makes an illustration look generated.
load_when: any bento tile, empty state, feature picture or product mock
---

# Illustration

The kit that survived several rejected rounds with the original author, who kept rejecting art that looked "HTML-coded" or "vibecoded": flat, hairline, skeleton, few parts, one accent, real short labels.

## The flat kit

- **Line**: 1px hairlines, rounded caps. Vector-effect non-scaling so strokes stay 1px at any size.
- **Fills**: two greys plus one lighter grey for "active". In ember dark: base `#262626`, surface `#2D2D2D`, active `#363636`, line `#4D4D4D`. Illustrations sit one step lighter than the page (`app #161616`, `panel #1C1C1C`) so they separate from it. For light themes, mirror the idea: illustration base one step darker than the page, never the same.
- **One accent**: amber for the thing the picture is about (the selection, the line being drawn, the active step). Nothing else is coloured.
- **No** gradients, shadows, glows, isometric or 3D, perspective, blur, textured noise (except the optional hatch shader behind line work).
- **Labels** are short, real and in the UI fonts (mono for tags): "Today", "Job detail", `export`. No lorem, no fake paragraphs.

## Skeleton frames

Where a canvas or screen appears, draw it as a plain box: rounded rect, hairline, optional name tag above. **Nothing inside**: no bars, pills, icons or text lines. If a frame needs to say what it is, the name tag does it. The empty box is the point; it keeps the picture honest (the real design is not shown) and calm.

## Product mocks (editor, agent, terminal)

- Show the product's real structure: top bar (logo, tabs, Publish), composer, live status line, canvas with named frames, selection outline with handles and a name tag.
- Animate as a story, 6 to 10 seconds, loop with a pause: a prompt types, frames appear one by one, a selection lands, an edit moves boxes. Only new things animate. See `motion.md` (loops).
- When another tool drives it (a terminal agent), keep the same mock and move the new element to the free side; do not draw a second product.
- The mock is a design concept, not a promise. List claims it implies in the hand-off.

## Brand logo grids (integrations)

- Official marks only (Simple Icons CC0 or the vendor's kit), each in its brand colour on a white rounded tile, always coloured, not on hover.
- No container panel behind the whole group. Tiles sit on the page.
- Arrange so it feels designed: concentric rows or a spiral, tile size shrinks and opacity falls toward the edge, with a radial mask. One slow `MotionValue` turns the arrangement; tiles stay upright.
- 40 to 60 marks is plenty. More looks like a logo wall from a template.
- Nearly white or yellow marks are darkened slightly so they read on white.

## What makes an illustration look generated

Reject the picture if it has: a magnifying glass, lightbulb, rocket, sparkles, gears or a robot; 3D tilted cards; gradient blobs; more than about 25 elements; text that is not a real UI label; a different line weight in each part; three or more colours; a drop shadow. Reduce, don't decorate. Ask: what is the one thing this picture says, and what could I delete?

## Consistency checklist

Same line weight, same two greys, same accent usage, same corner radius family, same label style across every tile in a section. Place new art next to the existing ones before shipping.

## Building them

Draw in React and SVG from shared primitives (`Art`, `Box`, `Line`, `Sans`, `Mono`), one palette constant, spring tokens from the motion file. Give each a phone crop. Playback only while on screen, finished frame under reduced motion.
