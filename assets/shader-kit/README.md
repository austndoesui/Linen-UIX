# Shader kit: the live auth field

**The auth right pane is a live WebGL shader, not an image.** `public/still/auth-field-still.webp` is only a fallback that shows for a moment before the first frame. If the pane is static, you used the image. Fix it with this file.

Everything needed is in this folder. It is copied from a landing page and runs on its own. Nothing is imported from the landing project.

## What's in this folder

```
shader-kit/
  public/still/auth-field-still.webp      fallback picture only
  auth-field-live-check.png               what it looks like running (a real capture, not the drawing)
  src/
    AuthLayout.tsx                        the layout: left form, right pane
    shaders/
      AuthField.tsx                       the one component you use
      ShaderCanvas.tsx                    the generic shader box (WebGL canvas, pause, resize, pointer)
      program.ts                          compiles the GLSL, sets uniforms
      glsl.ts                             the ASCII fragment shader (the picture itself)
      ascii.ts                            draws the character strip the shader reads
      shader.css                          required CSS
    lib/usePointerLight.ts                mouse light, all Framer Motion springs
    lib/useReducedMotionLive.ts           reduced motion, updates live
```

## Steps

1. `npm i motion` (import from `motion/react`). React 18 or 19. Nothing else.
2. Copy `src/shaders/*` into `src/shaders/` and `src/lib/*` into `src/lib/`. Don't edit the GLSL, `program.ts` or `ShaderCanvas.tsx`. If something fails, the cause is almost always in "Rules" below.
3. Copy `public/still/auth-field-still.webp` to `public/still/`. If your `public` path differs, change the `url()` in `shader.css`.
4. Import `shader.css` once in the global CSS or the app entry. **It is required.** Without it the canvas has no size and nothing shows.
5. Load **JetBrains Mono** (weight 700 must be available). The shader draws characters with it. `asciiFonts` waits for it. The app already ships it for code. If it isn't loaded, the still stays and no shader runs.
6. Render the pane. Use `AuthLayout.tsx` as the shared layout route for all auth pages, or put `<AuthField />` into your existing pane:

```tsx
<aside className="relative isolate hidden overflow-hidden bg-[#161616] min-[900px]:block">
  <AuthField />                       {/* first child, fills the pane */}
  <div className="absolute left-8 top-8 z-10">…caption…</div>
</aside>
```

   Keep the existing forms and their styling. Only the right pane changes (see `modules/product-ui.md`).

## How to check it is really running

All of these must be true in the browser, on `/login`:

- DevTools, Elements: the pane contains `<div class="shader auth-field" data-state="live">` with a `<canvas>` inside it.
- Wait 2 seconds. `data-state` is `live`. It becomes `paused` when you scroll it off screen or hide the tab.
- Two screenshots a second apart differ (the light sweeps across the characters and the characters flicker).
- Moving the mouse over the pane moves a light under the pointer. A click sends out a ring.
- Navigating `/login` to `/signup` does **not** reload the pane: the canvas element stays the same (the layout is mounted once).
- Emulate reduced motion in DevTools (Rendering, `prefers-reduced-motion`): one frame is drawn, then nothing moves.

`data-state` meanings: `still` (not started, or font not loaded), `live`, `paused` (off screen), `lost` (GPU context lost, the still shows).

If it stays `still`: the font did not load, the page has no WebGL, or `shader.css` was not imported. Check the console. A shader compile error is logged in development.

## Rules (they are why it breaks)

1. **Never use the webp as an `<img>` or as the only background.** It is the fallback inside the shader box only.
2. **Never animate or transform the `<canvas>`, or its box, with Framer Motion.** No `layout`, `animate={{ width }}`, `scale` or `x` on the shader box or on a parent that holds it. Fade a **wrapper** with opacity if you need to.
3. **Only one `AuthField` is mounted at a time**, in the layout that stays mounted across auth routes. Don't put it inside the `AnimatePresence` or the route component, and don't give it a changing `key`. Remounting makes a new WebGL context and a flash.
4. **`frag` is a module constant.** Never build the GLSL string inside a component.
5. **The pane needs a size.** `position: relative; isolation: isolate; overflow: hidden` and a real height (the grid cell is `min-h-dvh`). A box with height 0 draws nothing.
6. **Motion values, not state, for numbers that change** (`rise`, the pointer). Don't `setState` per frame.
7. **Hide it under 900px.** No shader runs on phones.
8. **The shader ignores form state.** No flash or shake on a wrong password.
9. **Not anywhere else in the app.** No shader in the shell, editor, canvas or chat (see `modules/shaders.md`). The other allowed surfaces (404/error, billing Pro card) use different programs that are not in this folder. Ask before adding them.

## Motion on this pane (Framer Motion)

| What | How |
|---|---|
| Characters grow out of the floor | `rise` motion value 0 to 1 over 1.8s, ease `[0.16, 1, 0.3, 1]`, once on mount. Starts at 1 with reduced motion. Already in `AuthField`. |
| Form changes between routes | `AnimatePresence mode="wait"` on the left column only: 180ms in, 120ms out. In `AuthLayout`. |
| Caption | fade and rise 8px, 180ms, delayed 120ms. |
| Pointer light | `usePointerLight`: springs follow the mouse, a slower one trails it, a ring runs out of a click. Listens on the window, so it works over text. |
| Idle | The light sweep and flicker run inside the shader at 30fps. Lower `fps` to 20 on slow machines. |

## Tuning

Only these. All are in `AuthField.tsx`.

- Cell size: the `8` in `asciiSheet(1 / fine(), 8)`. Bigger is coarser.
- Where the field starts: `uCta: box.clientHeight * 0.965`. Smaller lifts the floor.
- Brightness: `dim` (0.6 is calmer behind a lot of text).
- Frame rate: `fps={30}`.

## What was tested

I ran `AuthField` in a Vite and React 19 page, with Motion 12 and a headless Chromium with software WebGL, at a 720 by 900 pane. It compiled and typechecked, `data-state` was `live` with a canvas present, and two captures a second apart differed, including after the mouse moved. A capture is in `auth-field-live-check.png`. Not tested: your real app, `AuthLayout` with a real router, the reduced-motion path, a real GPU and a low-end laptop.
