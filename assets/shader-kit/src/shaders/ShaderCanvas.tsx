import { useEffect, useRef, type CSSProperties } from "react";
import { cancelFrame, frame, isMotionValue, type MotionValue } from "motion/react";
import { usePointerLight } from "../lib/usePointerLight";
import { useReducedMotionLive } from "../lib/useReducedMotionLive";
import { CELL } from "./glsl";
import { createProgram, type UniformValue } from "./program";

type Live = number | MotionValue<number> | MotionValue<number>[];

export type ShaderProps = {
  /** GLSL fragment source. Keep it a module constant: a new string means a new context. */
  frag: string;
  /** Values that change without a React render. Motion values are read inside the frame, never subscribed to. */
  uniforms?: Record<string, Live>;
  /** Values that depend on layout. Called on mount and whenever the box resizes, never per frame. */
  measure?: (box: HTMLDivElement) => Record<string, UniformValue>;
  /** Phase per second. Phase is integrated, so changing the speed never makes the picture jump. */
  speed?: number | MotionValue<number>;
  /** "dots": one shader pixel is a 3px square. "fine": one shader pixel is one screen pixel, up to 2 per CSS px. */
  grain?: "dots" | "fine";
  /** Frames per second. Slow pictures need fewer. */
  fps?: number;
  /** Pictures the shader samples, by uniform name. Called with measure, after `ready`. */
  textures?: (box: HTMLDivElement) => Record<string, TexImageSource>;
  /** Wait for this before the first frame (a font, say). The still shows until then. */
  ready?: () => Promise<unknown>;
  /** The shader follows the mouse and answers clicks: uPointer, uTail, uNear, uClick, uPulse (CSS px from the box's corner). */
  pointer?: boolean;
  className?: string;
  style?: CSSProperties;
};

/** CSS px per shader pixel in a "fine" shader. */
export const fine = () => 1 / Math.min(Math.max(window.devicePixelRatio, 1), 2);
const read = (v: Live): UniformValue => (typeof v === "number" ? v : Array.isArray(v) ? v.map((m) => m.get()) : v.get());

/**
 * One decorative shader over a still picture of itself (the still is the box's CSS background).
 * React renders one <div>, once. The canvas and its context belong to the effect.
 * data-state on the box: still | live | paused | lost
 */
export function ShaderCanvas({ frag, className = "", style, pointer = false, ...rest }: ShaderProps) {
  const boxRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotionLive();
  const light = useRef(usePointerLight(boxRef, pointer && !reduced));
  // Latest props without re-running the effect: a parent re-render must not touch the context.
  const props = useRef(rest);
  useEffect(() => { props.current = rest; });

  useEffect(() => {
    const box = boxRef.current;
    if (!box) return;

    let canvas: HTMLCanvasElement | null = null;
    let gl: WebGLRenderingContext | null = null;
    let program: ReturnType<typeof createProgram> = null;
    let layout: Record<string, UniformValue> = {};
    let phase = 40, last = 0, visible = false, running = false, starting = false, gone = false;
    const state = (s: string) => { box.dataset.state = s; };

    const draw = () => {
      if (!program || !canvas) return;
      program.set("R", [canvas.width, canvas.height]);
      program.set("T", phase);
      for (const k in layout) program.set(k, layout[k]);
      const live = { ...(pointer ? light.current : null), ...props.current.uniforms } as Record<string, Live>;
      for (const k in live) program.set(k, read(live[k]));
      program.draw();
    };
    const tick = ({ timestamp }: { timestamp: number }) => {
      if (timestamp - last < 1000 / (props.current.fps ?? 30) - 4) return;
      const speed = props.current.speed ?? 1;
      // The clamp hides the gap after a paused tab
      phase += Math.min((timestamp - last) / 1000, 0.1) * (isMotionValue(speed) ? speed.get() : (speed as number));
      last = timestamp;
      draw();
      if (box.dataset.state !== "live") state("live");
    };
    const play = () => {
      if (running || !program || !visible) return;
      if (reduced) { draw(); state("live"); return; } // one frame, then nothing moves
      running = true;
      frame.render(tick, true); // Motion's own loop: springs are up to date, and there is one rAF on the page
    };
    const pause = () => {
      if (!running) return;
      running = false;
      cancelFrame(tick);
      state("paused");
    };
    const size = () => {
      if (!canvas || !gl) return;
      // clientWidth is layout size. getBoundingClientRect would include a parent's transform mid-animation.
      const cell = props.current.grain === "fine" ? fine() : CELL;
      const w = Math.ceil(box.clientWidth / cell), h = Math.ceil(box.clientHeight / cell);
      if (!w || !h) return;
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w; canvas.height = h;
        canvas.style.width = `${w * cell}px`; canvas.style.height = `${h * cell}px`;
        gl.viewport(0, 0, w, h);
      }
      layout = props.current.measure?.(box) ?? {};
      const pictures = program && props.current.textures?.(box);
      for (const k in pictures) program!.texture(k, pictures[k]);
      draw(); // resizing clears the buffer, so repaint in the same task
    };
    const lost = (e: Event) => { e.preventDefault(); pause(); program = null; state("lost"); };
    const restored = () => { program = gl && createProgram(gl, frag); size(); play(); };
    const start = async () => {
      if (starting) return;
      starting = true;
      if (props.current.ready) await props.current.ready().catch(() => {});
      if (gone) return; // unmounted while waiting
      canvas = document.createElement("canvas");
      gl = canvas.getContext("webgl", { alpha: false, antialias: false, powerPreference: "low-power" });
      program = gl && createProgram(gl, frag);
      if (!program) { gl = null; canvas = null; return; } // the still picture stays
      canvas.addEventListener("webglcontextlost", lost);
      canvas.addEventListener("webglcontextrestored", restored);
      box.append(canvas);
      size();
      play();
    };

    const resize = new ResizeObserver(size);
    const view = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (!visible) return pause();
      if (canvas) play();
      else start(); // first time near the screen
    }, { rootMargin: "120px" });
    resize.observe(box);
    view.observe(box);

    return () => {
      gone = true;
      view.disconnect();
      resize.disconnect();
      pause();
      if (canvas) {
        canvas.removeEventListener("webglcontextlost", lost);
        canvas.removeEventListener("webglcontextrestored", restored);
        canvas.remove();
      }
      gl?.getExtension("WEBGL_lose_context")?.loseContext(); // hand the context back now, not at the next GC
      state("still");
    };
  }, [frag, reduced]);

  return <div ref={boxRef} aria-hidden="true" data-state="still" className={`shader ${className}`} style={style} />;
}
