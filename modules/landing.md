---
name: landing
description: Landing and marketing page structure: hero, bento, pricing, integrations, CTA and footer, in the gpui.rs-style code-first layout.
load_when: marketing sites, landing pages, pricing pages, launch pages
---

# Landing pages

Reference feel: gpui.rs. Dark, quiet, product-first, strong type, thin lines, a few precise pictures.

## Section order that worked

1. **Header**: flat white lockup, 4 links, one sign-in link, one primary button.
2. **Hero**: a 5 to 9 word headline, one sentence, primary + secondary button, under it the product mock (not code, not screenshots of someone else's UI). A soft glow shader behind, reacting to the mouse, fading before the words.
3. **Exports / formats**: the real logos of what you output (React, Vue, HTML, Figma) as tiles. Don't change them for other sections.
4. **What it does, and where it stops**: a bento with honest limits. Saying what the product does not do builds trust. One idea per tile.
5. **Workflow**: integrations as a spiral or concentric rings of coloured app tiles that fade at the edge.
6. **Bring your own tool** (if relevant): the hero's product mock with a terminal window driving it.
7. **Pricing**: Free tier first, then Pro and Team. One highlighted card with the wave shader. Real numbers, or clearly marked placeholders in the hand-off.
8. **Questions**: 6 to 8 accordions, answers `inert` when closed.
9. **Final call + footer**: one ASCII light field that continues from the call into the footer as you scroll. No brand text on the field; a headline and a button.

## Rules

- One H1. Headline says what the product does for whom, not "Reimagine…".
- Buttons: Primary (accent, weighted) and secondary (default). Never three buttons in a row.
- Keep body copy under 18px and 65ch. One sentence per feature tile.
- Section titles: left-aligned, `display` size, a 2-line max.
- Every illustration follows `illustration.md`; the number of shaders follows `shaders.md`.
- Show the product honestly: skeleton frames, real UI structure, no invented customers, logos or metrics. No testimonials unless real.
- Pricing: say plainly what the free tier includes; mark limits that are placeholders in `DESIGN.md`.
- Footer: columns of links (Product, Resources, Company, Legal), status line, social icons, the final shader as backdrop. Terms and Privacy marked as placeholders until they exist.

## Performance budget

Largest paint under 2.5s on a mid laptop. Fonts preloaded. Shader stills in webp under 100KB each, WebGL started only when the box nears the viewport. No layout shift from late fonts or images (reserve sizes). Five shaders is the ceiling; pause every off-screen one.

## Content to confirm, never to invent

Prices, limits, export claims, tool names, supported integrations, company names, legal links. List each placeholder in one table in `DESIGN.md`.
