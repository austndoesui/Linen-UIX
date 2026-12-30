---
name: shaders
description: Where WebGL shaders belong and where they never do, the four proven shader types, how to feed and size them, fallbacks, theme behaviour, and the reference kit in assets/shader-kit.
load_when: any hero, CTA, auth pane, pricing highlight, or a request for a "shader", glow, ASCII or animated background
---

# Shaders

A shader is a seasoning. The pages these rules came from use five on a long landing page and one on an auth screen. An app shell, editor, chat, tables and forms use none.

## Where they belong

| Place | Picture | Notes |
|---|---|---|
| Hero | Soft glow in square dots, reacts to mouse and click | Behind the headline; fades before the words |
| Auth pane | Full-bleed ASCII field rising from the floor | One per page, persistent across auth routes |
| Final CTA + footer | Same ASCII light as one continuous field | No logo or brand text on it; the field moves with scroll from CTA into footer |
| One highlighted pricing card | Slow waves in square dots | Unique to that card. Never reuse the waves anywhere else |
| Bento tiles | One canvas of pencil hatching behind line drawings | One canvas for all tiles, not one per tile |
| 404 and error pages | Allowed | Reuse the glow |

Never: app shell, editor canvas, chat, modals, tables, forms, anything with a lot of text. Never in two neighbouring sections with the same picture. If a shader would sit under reading text, make it quieter or use no shader.

## Kinds of picture

- **Dots**: light drawn in 3px squares with an ordered dither and three or four flat accent steps. The default.
- **Fine**: line work at screen resolution (at most 2 buffer pixels per CSS pixel), for hatching.
- **ASCII**: characters light to dense, drawn from a monospace strip. Characters must land on whole device pixels. Wait for the font before the first frame.

## Colour and theme

Shaders draw on a **fixed dark stage** in both themes: the stage is the dark theme's `app`, the light comes from the accent ramp. Wrap the shader pane in its own dark surface (`bg-[var(--lx-app)]` of the dark theme) and keep text on that pane light. This is a proposed convention (the original product is dark-only); the alternative is a second light-ground shader per picture, which doubles the work and was not designed. The ramp is baked into the fragment shader: to re-theme a shader, edit the ramp in `glsl.ts` (the `ink=vec3(...)` and `bg=` lines), then regenerate the stills.

## Rules that keep them from breaking

1. Motion moves boxes; the shader paints pixels. Never animate a `<canvas>`.
2. Changing numbers go to the shader as motion values (uniforms), not React state.
3. Never animate `width`, `height`, `layout` or `layoutId` on or around a canvas: it resizes the buffer every frame. Put the canvas in a fixed-size child and let the parent crop.
4. Measure with `clientWidth` and `offsetTop`, not `getBoundingClientRect()` (transforms distort it).
5. `frag` is a module constant. A template string built in render restarts the shader every render.
6. Set the buffer size to at most 2 device pixels per CSS pixel; cap the frame rate (30; 15 for hatching).
7. Pause off screen (`IntersectionObserver`, 120px margin). Paused tab, paused shader. Cap the time step at 0.1s.
8. WebGL contexts are limited (about 16): prefer one canvas over many. Never put a changing `key` on a shader or its parent.
9. Handle `webglcontextlost` (`preventDefault`, show the still) and `webglcontextrestored` (rebuild program, buffers and textures).
10. Speed is accumulated (`t += dt * speed`), not `time * speed`, or the picture jumps when speed changes.
11. Pointer entering: `jump()` the pointer springs first so the light does not fly in from the last position.
12. Reduced motion: draw one frame and stop.
13. Text stays off the bright part. Clear a rectangle around headlines (measure the headline block and pass it in).

## Fallbacks

Every shader ships a still image (`webp`) shown until the first frame, with no WebGL, and after a lost context. It is only a fallback. **A shader implemented as `<img src="…-still.webp">` is the most common wrong integration**: the pane looks right and never moves. Mark the box with `data-state` = `still | live | paused | lost` and test for `live` plus a `<canvas>` child.

## Reference kit

`assets/shader-kit/` is the tested live auth-pane ASCII field: `AuthField`, the generic `ShaderCanvas`, `program.ts`, `glsl.ts` (the ASCII fragment), `ascii.ts`, `shader.css`, pointer-light and reduced-motion hooks, an `AuthLayout` that keeps one field mounted across auth routes. Install: `npm i motion`, copy `src/shaders` and `src/lib`, import `shader.css` once, load JetBrains Mono 700. Its README lists how it was tested and what was not (a real GPU, Safari, Firefox, the reduced-motion path).

## Adding a new shader

Write the fragment in `glsl.ts`, wrap it in a small component that passes uniforms, `measure`, `speed` and a still. Don't write another WebGL setup. Check the table above first: if the place isn't listed, the answer is probably "no shader".
