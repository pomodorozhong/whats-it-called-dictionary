// Line drawings by slug: of the draft entries, for the grid cards and the entry's visual, and of the
// entries with a demo (omnibar, scrim), for the 3D prototypes.
// Every drawing is an SVG with a 120 × 76 viewBox, built from rects, lines, circles and paths.
//
// The class sets the paint (see .draw in main.css), so a drawing follows the page's colours:
//   l line   d dashed line   e faint line   h accent line   s paper-coloured line
//   f soft fill   i ink fill   a accent fill   a2 light accent fill   p paper fill
//   k see-through ink fill
import { esc } from "../lib/html.js";

const R = (x, y, w, h, c = "l", r = 2) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" class="${c}"/>`;
const L = (x1, y1, x2, y2, c = "l") => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="${c}"/>`;
const C = (x, y, r, c = "l") => `<circle cx="${x}" cy="${y}" r="${r}" class="${c}"/>`;
const P = (d, c = "l") => `<path d="${d}" class="${c}"/>`;
const times = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
const cursor = (x, y) => P(`M${x} ${y}l0 13 3.4-3 2.6 5.4 2.6-1.3-2.6-5.2 4.6-.4z`, "i");

const DRAWINGS = {
  omnibar: R(10, 10, 100, 15, "l", 7.5) + C(19, 17, 2.6) + L(21, 19, 23, 21) + R(28, 15.5, 36, 3.5, "i", 1) + R(10, 30, 100, 38, "f", 4) + R(14, 34, 92, 9, "a") + L(18, 51, 76, 51) + L(18, 60, 60, 60),
  scrim: R(8, 5, 104, 66, "f", 4) + L(16, 14, 60, 14) + L(16, 22, 100, 22) + L(16, 62, 80, 62) + R(8, 5, 104, 66, "k", 4) + R(34, 21, 52, 34, "p", 4) + L(41, 30, 70, 30) + R(60, 42, 20, 8, "a"),
  "split-button": R(16, 25, 88, 26, "p", 6) + R(16, 25, 62, 26, "a", 6) + R(16, 25, 88, 26, "l", 6) + L(78, 25, 78, 51) + P("M86 36l5 5 5-5"),
  "section-index": times(6, (i) => L(12, 12 + i * 10.5, 40 + (i * 23) % 40, 12 + i * 10.5)) + R(98, 5, 12, 66, "f", 6) + times(8, (i) => C(104, 12 + i * 7.5, 1.3, "i")) + C(104, 34.5, 5, "a"),
  "masonry-layout": [[10, 8, 30], [10, 42, 26], [36, 8, 18], [36, 30, 38], [62, 8, 40], [62, 52, 16], [88, 8, 24], [88, 36, 32]].map(([x, y, h], i) => R(x, y, 22, h, i === 3 ? "a" : i % 2 ? "f" : "l", 3)).join(""),
  "input-protector": R(20, 24, 66, 28, "d", 6) + L(32, 38, 58, 38) + C(86, 24, 12, "p") + C(86, 24, 12) + P("M86 24V12A12 12 0 0 1 96.4 30z", "a") + cursor(62, 48),
  "calendar-heatmap": times(91, (i) => { const x = Math.floor(i / 7), y = i % 7, v = (x * 7 + y * 5 + x * y) % 6; return R(10 + x * 7.8, 11 + y * 7.8, 6, 6, v > 3 ? "a" : v > 1 ? "a2" : "f", 1); }),
  concentricity: R(14, 8, 92, 60, "l", 22) + R(24, 18, 72, 40, "a", 12) + L(36, 30, 20.4, 14.4) + C(36, 30, 2, "i") + P("M14 30a22 22 0 0 1 22-22", "h"),
  "safe-triangle": R(10, 12, 38, 52, "f", 3) + R(13, 22, 32, 9, "i") + R(66, 22, 44, 46, "l", 3) + P("M34 27L66 22V68z", "a2") + P("M34 27L66 22V68z") + cursor(32, 25),
  "progressive-disclosure": L(14, 13, 72, 13) + L(14, 23, 88, 23) + R(14, 31, 92, 12, "a") + P("M94 35l4 4 4-4", "s") + L(26, 52, 94, 52, "e") + L(26, 60, 78, 60, "e") + L(26, 68, 86, 68, "e"),
  "vertical-stepper": L(28, 12, 28, 64) + C(28, 12, 5.5, "i") + C(28, 38, 7, "a") + C(28, 64, 5.5, "p") + C(28, 64, 5.5) + L(44, 12, 90, 12) + L(44, 38, 102, 38, "h") + L(44, 64, 78, 64),
  "60-30-10-rule": R(8, 12, 62, 52, "f", 0) + R(70, 12, 31, 52, "i", 0) + R(101, 12, 11, 52, "a", 0),
  "stable-click-targets": R(14, 12, 44, 18, "d", 5) + R(38, 38, 52, 22, "a", 5) + P("M36 32l10 5M46 37l-5 1M46 37l-1.500-4.500") + cursor(66, 48),
  "8-point-grid": times(84, (i) => C(12 + (i % 12) * 8.7, 9 + Math.floor(i / 12) * 9.6, 0.8, "i")) + R(20.7, 18.6, 34.8, 38.4, "a", 0) + R(64.2, 18.6, 34.8, 19.2, "l", 0),
  timeline: L(8, 38, 112, 38) + [[22, 1], [46, 0], [72, 1], [98, 0]].map(([x, u], i) => L(x, 38, x, u ? 20 : 56) + R(x - 11, u ? 10 : 56, 22, 10, i === 2 ? "a" : "f") + C(x, 38, 2.6, "i")).join(""),
  modal: R(8, 5, 104, 66, "l", 4) + L(8, 14, 112, 14) + R(30, 22, 60, 38, "p", 4) + R(30, 22, 60, 38, "l", 4) + P("M80 27l5 5M85 27l-5 5") + L(37, 33, 62, 33) + R(64, 47, 20, 8, "a"),
  "liquid-glass": times(9, (i) => L(8 + i * 13, 6, 8 + i * 13, 70)) + C(62, 38, 24, "p") + times(5, (i) => P(`M${46 + i * 8} ${38 - [16, 21, 23, 21, 16][i]}Q${34 + i * 14} 38 ${46 + i * 8} ${38 + [16, 21, 23, 21, 16][i]}`, "h")) + C(62, 38, 24),
  "master-detail": R(8, 6, 104, 64, "l", 4) + L(44, 6, 44, 70) + times(5, (i) => (i === 1 ? R(11, 21, 30, 10, "a") : L(14, 14 + i * 12, 34, 14 + i * 12))) + R(52, 14, 52, 24, "f") + L(52, 48, 98, 48) + L(52, 57, 84, 57),
};

export const hasDrawing = (slug) => Object.hasOwn(DRAWINGS, slug);

export function drawing({ slug, name }, cls = "") {
  return `<svg viewBox="0 0 120 76" class="draw ${cls}" role="img" aria-label="${esc(name)}, drawn">${DRAWINGS[slug]}</svg>`;
}
