---
name: branding
description: Logo files and variants, chrome/iridescent finishes, solid app icons, the brand-kit page, banners and avatars.
load_when: logo, app icon, favicon, banner, social image, brand page, or any "make it look branded" task
---

# Branding

## File set (the minimum a product needs)

| Group | Files |
|---|---|
| Flat | mark and lockup in white, black and the accent; SVG, plus PNG 16 to 1024 |
| Finish (chrome / iridescent) | mark and lockup for dark and for light backgrounds; app icon; avatars |
| Solid app icons | tactile and debossed, SVG + PNG at 16, 32, 64, 180, 512, 1024 |
| Banners | GitHub, X, LinkedIn, YouTube, Product Hunt; flat and finish versions |
| Brand page | `branding.html`: logo variants, clear space, minimum sizes, colour tokens (both themes), type, do and don't, downloads |

Flat logo files are the source of truth. Other variants are generated from them and never redrawn by hand. Once a mark is approved, regenerating must leave flat files byte-identical (a check in the build catches drift).

## Where which logo goes

- **Header, footer, in-product, documents**: the flat white (dark) or flat black (light) lockup. The finish version is for hero moments, banners and avatars, not navigation.
- **Favicon and small sizes**: the solid tactile icon. Debossed loses its depth below about 32px.
- **Never** recolour a finish logo, mask it, run a shader through it, put it on a busy photo, or add effects to the flat one.

## Chrome / iridescent finish

A metallic finish for the mark only.
- Build it as an SVG filter on the flat shape: blurred height map to a bevel (lighting), then `feComponentTransfer` colour tables mapping luminance to a colour ramp, then a thin rim.
- **The ramp is warm and tied to the accent**, not a stock violet-blue-pink. For ember: `#FFEEDF`, `#FFB766`, `#F98C1F`, `#F25C14`, `#D2380D`, `#8E2306` (peach highlight to deep red-brown). If a ramp reads as gold, push it redder and drop the yellow; if it reads as generic "iridescent", it is off-brand.
- On light backgrounds the rim is deep brown (`#3A1A05`), not navy.
- Keep the shape, bevel and noise fixed. Changing the look means changing the ramp only.
- Provide filter-free fallbacks where a tool cannot read SVG filters (Figma, Illustrator): export PNG.
- Chrome ramp colours are for the logo only, never buttons, text or charts.

## Solid app icons

Tactile: accent face, darker band underneath, like the product's buttons. Debossed: a light grey mark pressed into a dark tile (`#2E2E2E` to `#1E1E1E`); the mark is grey, not black, so the pressed effect is visible on a dark tile. Gradients only, no filters (so design tools import them). iOS and Android masks apply their own rounding: keep important content inside the inner 80%.

## Geometric marks (when drawing a new one)

Take inspiration from the shapes modern SaaS marks share: a single geometric idea, constructed from circles, arcs and straight cuts; legible at 16px; works in one colour; survives being cropped to a circle or a rounded square. Test the mark in a 16px favicon, in white on dark, in black on light and as a 1-colour stamp before adding a finish.

## Brand-kit page

Self-contained HTML, no build step, opens from a folder. Sections: logo, finish, app icons, colour (dark and light token tables with copy buttons), type, banners, avatars, usage rules, downloads. Colour swatches show contrast ratios. State where the file set is generated from so it can be rebuilt.

## Avatars and social

Chrome mark on a dark tile for avatars; the banner has a quiet shader or flat gradient-free backdrop and the lockup left-aligned inside the safe area. Always check the avatar in a circle crop.
