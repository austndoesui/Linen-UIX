import { useEffect, useRef } from "react";
import { animate, useMotionValue } from "motion/react";
import { ASCII } from "./glsl";
import { asciiFonts, asciiSheet, type AsciiSheet } from "./ascii";
import { fine, ShaderCanvas } from "./ShaderCanvas";
import { useReducedMotionLive } from "../lib/useReducedMotionLive";

const fade = (stops: string) => ({ maskImage: `linear-gradient(${stops})`, WebkitMaskImage: `linear-gradient(${stops})` });

/**
 * The auth pane's ASCII field. It is a LIVE WebGL shader, not an image.
 * Put it as the FIRST child of a `relative isolate overflow-hidden` pane. It fills the pane.
 * The webp in /still/ is only what shows before the first frame (font loading), with reduced motion off-screen, or after a lost context.
 */
export function AuthField({ dim = false }: { dim?: boolean }) {
  const reduced = useReducedMotionLive();
  const rise = useMotionValue(reduced ? 1 : 0);   // 0..1, grows the characters out of the floor
  const none = useMotionValue(0);                 // uSlide: the landing slides the light into its footer. Not used here.
  const sheet = useRef<AsciiSheet>(null);

  useEffect(() => {
    if (reduced) { rise.set(1); return; }
    const a = animate(rise, 1, { duration: 1.8, ease: [0.16, 1, 0.3, 1] });
    return () => a.stop();
  }, [reduced]);

  return (
    <ShaderCanvas
      frag={ASCII} pointer grain="fine" fps={30}
      uniforms={{ uRise: rise, uSlide: none }}
      ready={asciiFonts}
      measure={(box) => {
        sheet.current = asciiSheet(1 / fine(), 8);          // 8px cells, about 13px type
        return {
          ...sheet.current.uniforms,
          uCta: box.clientHeight * 0.965,                    // the floor, near the bottom edge
          uFoot: 0,
          uHole: [0, -4000, 1, 1],                           // no headline to part around: hole off screen
        };
      }}
      textures={() => sheet.current!.textures}
      className="auth-field"
      style={{ ...fade("#0000,#000 22%"), opacity: dim ? 0.6 : 1 }} // lx-allow: mask alpha, not a colour
    />
  );
}
