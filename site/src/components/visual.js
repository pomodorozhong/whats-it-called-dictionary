// The entry's visual: a mode switch ("Annotated" / "Try it") above a stage that a demo fills in.
// Layouts render visual(entry) as HTML, then call hydrateVisuals(root) after inserting it.
import { bySlug } from "../data/entries.js";
import { esc, field } from "../lib/html.js";
import { renderOmnibar, omnibarThumb } from "./omnibar-demo.js";
import { renderScrim, scrimThumb } from "./scrim-demo.js";

const DEMOS = { omnibar: renderOmnibar, scrim: renderScrim };
const THUMBS = { omnibar: omnibarThumb, scrim: scrimThumb };

function placeholder(label) {
  return `<div class="grid h-full w-full max-w-md place-items-center rounded-lg border-2 border-dashed border-line text-sm text-muted">${esc(label)} visual</div>`;
}

const modeButton = (mode, label, current) =>
  `<button type="button" data-mode-btn="${mode}" aria-pressed="${mode === current}"
    class="px-2.5 py-1 text-xs aria-pressed:bg-ink aria-pressed:text-paper">${label}</button>`;

// size: "hero" (wide, short), "stage" (fills its column), "inline" (normal block)
export function visual(entry, { size = "inline", mode = "annotated", showCaption = true } = {}) {
  const interactive = Boolean(DEMOS[entry.visual?.kind]);
  const height = { hero: "min-h-72", stage: "flex-1 min-h-80", inline: "min-h-80" }[size];
  const toolbar = interactive
    ? `<div class="absolute right-3 top-3 z-10 inline-flex overflow-hidden rounded-lg border border-line bg-paper" role="group" aria-label="Visual mode">
        ${modeButton("annotated", "Annotated", mode)}${modeButton("try", "Try it", mode)}</div>`
    : "";
  return `<div class="flex flex-col gap-2 ${size === "stage" ? "flex-1" : ""}">
    ${field(entry.visual?.kind === "placeholder" ? "annotated visual" : "annotated visual + live demo",
      `${toolbar}<div data-stage class="grid h-full place-items-center p-6 pt-14">${interactive ? "" : placeholder(entry.name)}</div>`,
      `f-abs relative flex ${height} flex-col bg-fill ${size === "hero" ? "" : "rounded-xl"}`,
      { attrs: `data-visual="${entry.slug}" data-mode="${mode}"` })}
    ${showCaption && entry.visual?.caption ? field("visual caption", `<p class="text-sm text-muted">${esc(entry.visual.caption)}</p>`, size === "hero" ? "px-5" : "") : ""}
  </div>`;
}

export function thumb(entry) {
  const make = THUMBS[entry.visual?.kind];
  return `<div class="grid h-28 place-items-center overflow-hidden rounded-lg bg-fill p-3">${make ? make() : `<span class="text-xs text-muted">${esc(entry.name)}</span>`}</div>`;
}

export function hydrateVisuals(root) {
  root.querySelectorAll("[data-visual]").forEach((box) => {
    const entry = bySlug[box.dataset.visual];
    const demo = DEMOS[entry?.visual?.kind];
    if (!demo) return;
    const stage = box.querySelector("[data-stage]");
    const show = (mode) => {
      box.dataset.mode = mode;
      box.querySelectorAll("[data-mode-btn]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.modeBtn === mode)));
      demo(stage, mode);
    };
    box.querySelectorAll("[data-mode-btn]").forEach((b) => b.addEventListener("click", () => show(b.dataset.modeBtn)));
    show(box.dataset.mode);
  });
}

// A plain placeholder for a look-alike term (used by prototype 1's comparison switch).
export function comparePlaceholder(name, diff) {
  return `<div class="grid w-full max-w-md gap-3 text-center">${placeholder(name).replace("h-full", "h-48")}<p class="text-sm text-muted">${esc(diff)}</p></div>`;
}
