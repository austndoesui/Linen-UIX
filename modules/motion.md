---
name: motion
description: Motion tokens, where motion belongs per component, Framer Motion (Motion) rules, loops, agent-state animation, reduced motion.
load_when: adding animation, transitions, loops, scroll effects or agent/chat states
---

# Motion

Package `motion` (the current Framer Motion). `import { motion } from "motion/react"`. Wrap the app in `<MotionConfig reducedMotion="user">`.

## Tokens (one file, `src/lib/motion.ts`; never type a duration in a component)

| Token | Value | For |
|---|---|---|
| `duration.micro` | 0.12s | Hover, press feedback |
| `duration.fast` | 0.16s to 0.18s | Exits, small swaps, menus |
| `duration.base` | 0.26s to 0.28s | Panels, accordions, bubbles |
| `duration.slow` | 0.6s | Sections entering |
| `ease.out` | `[.2, .8, .2, 1]` | Anything arriving |
| `ease.inOut` | `[.6, 0, .2, 1]` | A to B moves |
| `spring.snap` | stiffness 520, damping 40 | Follows a click |
| `spring.soft` | 260 / 28 | Card lift, panels |
| `light` | 60 / 18 | Every number that reaches a shader |

Exits are faster than entrances. Entrances travel 8 to 18px; siblings stagger 0.05 to 0.07s. Springs have little or no bounce.

## Rules

1. Only new things animate. Existing messages, rows and tokens streaming in do not re-animate. Nothing animates while dragging.
2. Animate `opacity` and `transform`. Animate size only where no canvas is inside.
3. One owner per property: if CSS transitions `transform` on an element, Motion must not touch that element's `x`, `y` or `scale`.
4. Frequently changing values are motion values (`useMotionValue`, `useSpring`, `useScroll`), never React state.
5. Use stable `key`s in `AnimatePresence`; `initial={false}` stops first-render animation of existing content; `mode="wait"` around shaders so two contexts never live at once.
6. Loops run only while on screen (`useInView`) and use `ease: "linear"` for the loop timeline with a per-segment ease (one cubic-bezier would bend the whole timeline). SVG `pathLength` paths need a class that disables `vector-effect: non-scaling-stroke`.
7. Join Motion's frame loop (`frame.render(tick, true)` and `cancelFrame(tick)`), never your own `requestAnimationFrame`.
8. A section's entrance (`Reveal`) is not nested in another (opacity multiplies).

## Where motion goes

| Component | Motion |
|---|---|
| Button | CSS press only (2px). Not a motion component |
| Menu, popover | Fade + 4px rise + 0.98 to 1 scale, 0.16s; exit 0.12s |
| Modal | Backdrop fades; panel rises 8px; focus moves in |
| Tabs | Pill slides with `layoutId`; put `borderRadius` in `style` so Motion corrects it |
| Accordion | `height: "auto"`; closed content is `inert`; padding on the inner element |
| Toast | Slides 8px, auto-dismisses; reduced motion fades only |
| List | New row fades and rises; deletion collapses height |
| Page | Content fades 0.18s; nothing slides sideways |
| Right panel | Width/translate with `spring.soft`; the canvas beside it reflows once, not per frame |
| Card lift | `whileHover={{ y: -4 }}` and no CSS transform on that card |
| Number or status change | `AnimatePresence mode="popLayout"` swap |

## Agent and chat states

- **Thinking**: text only, soft shimmer sweeping across the label, a small own-SVG icon morphing through 4 or 5 shapes. No box.
- **Working**: a live label naming the real action. Tool steps appear one at a time as quiet rows behind a thin left rule (icon, verb, target, +/- counts). Open while running, collapse when done.
- **Done**: icon settles, then a short summary, changed screens as rows, Undo, View changes, anything that failed.
- **Waiting for approval, stopped, error with retry, jump to latest**: static cards that enter once; no pulsing red.
- **Cards** (question, plan, tasks, approval, review): rise 8px and fade in, 0.26s; answered cards collapse to a one-line summary.
- Streaming tokens never trigger a re-animation of the bubble.

## Reduced motion

`MotionConfig reducedMotion="user"` removes movement and keeps fades. It does **not** reach: shaders (draw one frame, stop), CSS keyframes and transitions (add a `prefers-reduced-motion` media query), and timed loops (show the finished picture). Use a hook that also reacts to the setting changing live.

## Server rendering

Add `"use client"` to files using Motion. Touch `window` or `matchMedia` only in effects. Shader boxes render an empty box with the still, and the canvas is added in the browser. Entrances start at `opacity: 0` in server HTML; use `initial={false}` for text that must show immediately.

## Breakage table

| You see | Cause |
|---|---|
| Flicker while something animates | `layout`/`width`/`height` on a shader parent |
| Dots look soft | `scale` on a parent, or CSS-stretched canvas |
| Blank in dev only | StrictMode double mount killed a reused context |
| Button press stopped | Motion's inline `transform` beats the CSS |
| Picture jumps when speed changes | `time * speed` |
