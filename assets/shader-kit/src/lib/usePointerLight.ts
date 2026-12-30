import { useEffect, type RefObject } from "react";
import { animate, useMotionValue, useSpring, type MotionValue } from "motion/react";

/**
 * The mouse as a light, for shaders. All of it is Framer Motion: a spring that follows the pointer, a slower one that
 * trails behind it, a spring for how close it is, and a ring that runs out from a click.
 * Listens on the window, so it keeps working while the pointer is over words and buttons on top of the shader.
 */
export function usePointerLight(box: RefObject<HTMLElement | null>, on: boolean) {
  const x = useMotionValue(0), y = useMotionValue(0), near = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 170, damping: 24 }), sy = useSpring(y, { stiffness: 170, damping: 24 });
  const tx = useSpring(x, { stiffness: 42, damping: 15 }), ty = useSpring(y, { stiffness: 42, damping: 15 });
  const heat = useSpring(near, { stiffness: 80, damping: 20 });
  const cx = useMotionValue(0), cy = useMotionValue(0), pulse = useMotionValue(1);

  useEffect(() => {
    if (!on) return;
    const inside = (e: PointerEvent) => {
      const r = box.current?.getBoundingClientRect();
      if (!r) return null;
      const px = e.clientX - r.left, py = e.clientY - r.top;
      return px >= 0 && py >= 0 && px <= r.width && py <= r.height ? [px, py] : null;
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      const at = inside(e);
      if (!at) return near.set(0);
      // Coming in from outside: appear under the pointer instead of flying across
      if (heat.get() < 0.02) { x.jump(at[0]); y.jump(at[1]); sx.jump(at[0]); sy.jump(at[1]); tx.jump(at[0]); ty.jump(at[1]); }
      x.set(at[0]); y.set(at[1]); near.set(1);
    };
    const down = (e: PointerEvent) => {
      const at = inside(e);
      if (!at) return;
      cx.set(at[0]); cy.set(at[1]);
      animate(pulse, [0, 1], { duration: 1.3, ease: "easeOut" });
    };
    const leave = () => near.set(0);
    addEventListener("pointermove", move, { passive: true });
    addEventListener("pointerdown", down, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      removeEventListener("pointermove", move);
      removeEventListener("pointerdown", down);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, [on]);

  return { uPointer: [sx, sy], uTail: [tx, ty], uNear: heat, uClick: [cx, cy], uPulse: pulse } satisfies Record<string, MotionValue<number> | MotionValue<number>[]>;
}
