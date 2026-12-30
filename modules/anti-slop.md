---
name: anti-slop
description: The tells of generic AI-looking design and what to do instead; a review checklist to run on any output.
load_when: before showing any design; reviewing your own output; when asked to make something "not generic" or "not AI-looking"
---

# Anti-slop

Slop is output nobody decided. These are the tells, with the replacement.

| Tell | Instead |
|---|---|
| Inter/Geist/Roboto + purple-to-blue gradient on white or near-black | Preset font, one warm or distinctive accent, no gradients |
| Gradient text | Solid `t1` with tight tracking |
| Sparkles icon or emoji next to "AI" | A plain verb. No decoration |
| Glass cards with blur and a glow border | Flat panel, hairline, lightness for depth |
| Everything in rounded cards, cards in cards | Spacing and hairlines; one level of container |
| Identical 3-up feature cards with a circle icon each | A bento with different tile sizes, or one strong picture and a list |
| Stock hero: centred headline, two buttons, glowing orb | Product mock in the hero, honest headline |
| "Supercharge", "Unlock", "Seamless", "Revolutionize" | The concrete thing the user can do |
| Fake logos, fake testimonials, "10x faster" | Nothing, or real marks and measured claims |
| Lorem ipsum, "John Doe", "Acme" | Plausible specific data |
| Magnifier, lightbulb, rocket, robot illustrations | Skeleton frames and real UI structure |
| 3D isometric or tilted illustrations | Flat hairline illustrations |
| Shadow on every element | Shadows only on floating layers |
| Three accent colours | One accent; status colours only for status |
| Everything animating | Only new things; loops only on screen |
| Centre-aligned paragraphs | Left-aligned text, max 65ch |
| All-caps tiny labels everywhere | Sentence case; caps rarely |
| Pure black and pure white | Token greys |
| Dense dashboard of equal-weight widgets | One primary view, secondary data behind it |

## The self-review (answer in writing before showing)

1. What is the one thing a visitor should do on this screen? Is it the only primary button?
2. Squint test: do the title and primary action survive blur?
3. Could this screen belong to any other product? What is specific to this one?
4. Count the colours that are not greys. More than one accent plus status colours?
5. Count boxes inside boxes. Any?
6. Delete test: remove the three least important elements. Did it get better?
7. Show it in the other theme. Does anything vanish or glare?
8. Does every illustration obey the kit (two greys, one accent, hairlines)?
9. Is any copy a placeholder, a cliché or longer than needed?
10. Run `lint_design.py` and `audit_page.py`.

If you are unsure whether something is slop, it probably is: remove it.

## Inspiration, properly

Before drawing a new surface, screenshot two or three real, well-made products in the same category (and the actual pages of the product you are extending). Note structure and spacing, not styling to copy. Never reproduce another product's marks or illustrations.
