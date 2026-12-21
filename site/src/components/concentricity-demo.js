// Concentricity drawings: a rounded card with a nested card or pill inside it, drawn as SVG.
// The visual's "annotated" mode compares the same radius with a concentric one; "try" has sliders
// for the card radius, the inset and the pill height. caseDrawing() draws the entry's cases.

// The card fills a 220 × 140 view box, 10 units in from each side.
const VIEW = { w: 220, h: 140 };
const CARD = { x: 10, y: 10, w: 200, h: 120 };

// A rectangle path with its own radius per corner: top left, top right, bottom right, bottom left.
function rrect(x, y, w, h, radii) {
  const [tl, tr, br, bl] = radii.map((r) => Math.max(0, Math.min(r, w / 2, h / 2)));
  return `M${x + tl},${y} H${x + w - tr} A${tr},${tr} 0 0 1 ${x + w},${y + tr} V${y + h - br} A${br},${br} 0 0 1 ${x + w - br},${y + h}
    H${x + bl} A${bl},${bl} 0 0 1 ${x},${y + h - bl} V${y + tl} A${tl},${tl} 0 0 1 ${x + tl},${y} Z`;
}

const all = (r) => [r, r, r, r];

// The inner shape's box and corner radii for a scene.
// inner.kind "card": a nested card inset by d with radius r.
// inner.kind "pill": a pill of height h, inset by d, in the top-right corner or centred on the bottom side.
function innerShape({ inner }) {
  const { d } = inner;
  if (inner.kind === "card") {
    return { x: CARD.x + d, y: CARD.y + d, w: CARD.w - 2 * d, h: CARD.h - 2 * d, radii: all(inner.r) };
  }
  const h = inner.h;
  const w = Math.round(h * 2.4);
  const radii = inner.radii ?? all(h / 2);
  if (inner.place === "side") return { x: CARD.x + CARD.w / 2 - w / 2, y: CARD.y + CARD.h - d - h, w, h, radii };
  return { x: CARD.x + CARD.w - d - w, y: CARD.y + d, w, h, radii };
}

// Draws a scene: { R: the card's radius, inner: see innerShape, centres: mark the top-right corners' centres }.
export function scene(opts, { label = "" } = {}) {
  const { R } = opts;
  const s = innerShape(opts);
  const box = (r) => Math.max(0, Math.min(r, s.w / 2, s.h / 2));
  const tr = box(s.radii[1]);
  const outerCentre = [CARD.x + CARD.w - R, CARD.y + R];
  const innerCentre = [s.x + s.w - tr, s.y + tr];
  const centres = opts.centres !== false && opts.inner.place !== "side";
  const dot = ([cx, cy], style) => `<circle cx="${cx}" cy="${cy}" r="2.6" style="${style}"/>`;
  return `<svg viewBox="0 0 ${VIEW.w} ${VIEW.h}" class="h-auto w-full" role="img" aria-label="${label}">
    <path d="${rrect(CARD.x, CARD.y, CARD.w, CARD.h, all(R))}" style="fill:var(--paper);stroke:var(--ink);stroke-width:1.5"/>
    <path d="${rrect(s.x, s.y, s.w, s.h, s.radii)}" style="fill:var(--accent-soft);stroke:var(--accent);stroke-width:1.5"/>
    ${centres ? `
      <circle cx="${outerCentre[0]}" cy="${outerCentre[1]}" r="${R}" style="fill:none;stroke:var(--muted);stroke-dasharray:2 3;stroke-width:0.8"/>
      ${dot(outerCentre, "fill:var(--paper);stroke:var(--ink);stroke-width:1.2")}
      ${dot(innerCentre, "fill:var(--accent)")}` : ""}
  </svg>`;
}

// A case from the entry's cases field.
export const caseDrawing = (c) => scene(c.scene, { label: c.title });

const legend = `<p class="flex flex-wrap justify-center gap-x-4 gap-y-1 text-xs text-muted">
  <span><span class="inline-block size-2.5 rounded-full border-[1.5px] border-ink bg-paper align-middle"></span> outer corner's centre</span>
  <span><span class="inline-block size-2.5 rounded-full bg-accent align-middle"></span> inner corner's centre</span></p>`;

function annotated(stage) {
  const pair = [
    ["Same radius (28 inside and out): the centres split and the gap pinches at the corner.", { R: 28, inner: { kind: "card", d: 12, r: 28 } }, "text-bad"],
    ["Concentric (28 − 12 = 16 inside): one centre, an even gap all the way round.", { R: 28, inner: { kind: "card", d: 12, r: 16 } }, "text-good"],
  ];
  stage.innerHTML = `<div class="grid w-full max-w-2xl gap-3">
    <div class="grid gap-4 sm:grid-cols-2">${pair.map(([text, opts, cls], i) => `<figure class="grid gap-1.5">
      ${scene(opts, { label: text })}
      <figcaption class="text-xs"><b class="${cls}">${i ? "Right" : "Wrong"}.</b> ${text}</figcaption></figure>`).join("")}</div>
    ${legend}</div>`;
}

const slider = (name, label, min, max, value) => `<label class="grid grid-cols-[7.5rem_1fr_2.5rem] items-center gap-2 text-xs text-muted">${label}
  <input data-${name} type="range" min="${min}" max="${max}" value="${value}" class="accent-[var(--accent)]">
  <output data-${name}-out class="tabular-nums">${value}</output></label>`;

function tryIt(stage) {
  stage.innerHTML = `<div class="grid w-full max-w-md gap-3">
    <div data-drawing></div>
    ${legend}
    <div class="grid gap-1.5">${slider("radius", "Card radius", 0, 48, 28)}${slider("inset", "Inset", 0, 32, 8)}${slider("pill", "Pill height", 16, 48, 24)}</div>
    <p data-status aria-live="polite" class="min-h-10 text-sm"></p>
    <div class="flex flex-wrap gap-2">
      <button type="button" data-fit="inset" class="rounded-md border border-line bg-paper px-2.5 py-1 text-xs">Fit the inset</button>
      <button type="button" data-fit="radius" class="rounded-md border border-line bg-paper px-2.5 py-1 text-xs">Fit the card radius</button>
    </div></div>`;
  const $ = (sel) => stage.querySelector(sel);
  const inputs = { radius: $("[data-radius]"), inset: $("[data-inset]"), pill: $("[data-pill]") };
  const update = () => {
    const [R, d, h] = [inputs.radius, inputs.inset, inputs.pill].map((i) => Number(i.value));
    for (const [k, i] of Object.entries(inputs)) $(`[data-${k}-out]`).textContent = i.value;
    $("[data-drawing]").innerHTML = scene({ R, inner: { kind: "pill", place: "corner", d, h } }, { label: "A pill in the card's top-right corner" });
    const want = Math.max(0, R - d);
    const p = h / 2;
    const fitInset = R - p;
    let text;
    if (Math.abs(p - want) <= 0.5) text = `<b class="text-good">Concentric.</b> The pill's radius (${p}) matches card radius − inset (${R} − ${d} = ${want}).`;
    else if (p > want) {
      text = fitInset >= 0
        ? `<b class="text-bad">The pill is rounder than the corner around it,</b> so the gap pinches at the corner. Set the inset to ${R} − ${p} = ${fitInset}, or the card radius to ${d} + ${p} = ${d + p}.`
        : `<b class="text-bad">The card is too square for this pill.</b> No inset fits: make the card radius at least ${p}, the pill's radius, such as ${d} + ${p} = ${d + p} to keep this inset.`;
    } else text = `<b class="text-bad">The pill is flatter than the corner around it,</b> so the gap widens at the corner. Set the inset to ${R} − ${p} = ${fitInset}, or the card radius to ${d} + ${p} = ${d + p}.`;
    $("[data-status]").innerHTML = text;
  };
  const clampTo = (input, v) => { input.value = String(Math.min(Number(input.max), Math.max(Number(input.min), v))); };
  stage.querySelectorAll("[data-fit]").forEach((b) => b.addEventListener("click", () => {
    const [R, d, h] = [inputs.radius, inputs.inset, inputs.pill].map((i) => Number(i.value));
    if (b.dataset.fit === "inset") clampTo(inputs.inset, Math.round(R - h / 2));
    else clampTo(inputs.radius, Math.round(d + h / 2));
    update();
  }));
  Object.values(inputs).forEach((i) => i.addEventListener("input", update));
  update();
}

export function renderConcentricity(stage, mode) {
  if (mode === "annotated") annotated(stage);
  else tryIt(stage);
}

export function concentricityThumb() {
  return `<div class="w-4/5">${scene({ R: 28, inner: { kind: "pill", place: "corner", d: 16, h: 24 }, centres: false }, { label: "" })}</div>`;
}
