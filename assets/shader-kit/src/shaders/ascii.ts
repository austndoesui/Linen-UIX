// Draws the strip of characters the final-call shader reads.
import type { UniformValue } from "./program";

/** Empty, then characters from light to dense. */
const GLYPHS = [..." .:-=+*#%@"];
const MONO = '"JetBrains Mono", ui-monospace, monospace';

export const asciiFonts = () => document.fonts.load(`700 12px ${MONO}`, "@#");

export type AsciiSheet = { uniforms: Record<string, UniformValue>; textures: Record<string, HTMLCanvasElement> };

/** px = shader pixels per CSS px, cell = character width in CSS px. */
export function asciiSheet(px: number, cell: number): AsciiSheet {
  // Whole pixels, so every character stays sharp
  const cw = Math.max(5, Math.round(cell * px)), ch = Math.round(cw * 1.6);
  const canvas = document.createElement("canvas");
  canvas.width = cw * GLYPHS.length; canvas.height = ch;
  const c = canvas.getContext("2d")!;
  c.fillStyle = "#000"; c.fillRect(0, 0, canvas.width, ch); // lx-allow: canvas mask
  c.fillStyle = "#fff"; c.font = `700 ${cw / 0.62}px ${MONO}`; // lx-allow: canvas mask
  c.textAlign = "center"; c.textBaseline = "middle";
  GLYPHS.forEach((g, i) => c.fillText(g, (i + 0.5) * cw, ch * 0.53));
  return { uniforms: { uCell: [cw, ch], uCount: GLYPHS.length, uPx: px }, textures: { uGlyphs: canvas } };
}
