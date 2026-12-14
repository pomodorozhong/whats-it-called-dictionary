// Section blocks shared by the three layouts. Each returns "" when its field is missing.
import { href } from "../lib/router.js";
import { esc, field, rich } from "../lib/html.js";

export const chip = (text, cls = "") =>
  `<span class="rounded-full border border-line bg-paper px-2.5 py-0.5 text-sm ${cls}">${esc(text)}</span>`;

export function aliases(entry, { limit = Infinity } = {}) {
  if (!entry.aliases?.length) return "";
  const shown = entry.aliases.slice(0, limit);
  const more = entry.aliases.length - shown.length;
  return field("aliases", `<div class="flex flex-wrap gap-1.5">${shown.map((a) => chip(a)).join("")}${more > 0 ? chip(`+${more}`, "text-muted") : ""}</div>`);
}

export const explanation = (entry) =>
  entry.explanation?.length ? field("explanation", entry.explanation.map((p) => `<p>${esc(p)}</p>`).join(""), "grid gap-2") : "";

export const whenToUse = (entry) =>
  entry.whenToUse ? field("when to use", `<p><b>Use it when</b> ${esc(entry.whenToUse)}</p>`) : "";

export function quickFacts(entry) {
  const rows = [["Used in", entry.usedIn], ["Platforms", entry.platforms?.join(", ")], ["Built on", entry.builtOn]].filter(([, v]) => v);
  if (!rows.length) return "";
  return field("quick facts", rows.map(([k, v]) => `<dt class="text-muted">${k}</dt><dd>${rich(v)}</dd>`).join(""),
    "grid grid-cols-[max-content_1fr] gap-x-4 gap-y-1 text-sm", { tag: "dl" });
}

export function confused(entry, { visuals = true } = {}) {
  if (!entry.confused?.length) return "";
  return field(visuals ? "confused terms (+ mini visuals)" : "confused terms",
    entry.confused.map((c) => `<div class="grid content-start gap-2">
      ${visuals ? `<div class="grid h-24 place-items-center rounded-lg border-2 border-dashed border-line bg-fill text-xs text-muted">${esc(c.name)}</div>` : ""}
      <p class="text-sm"><b>${esc(c.name)}:</b> ${rich(c.diff)}</p></div>`).join(""),
    `grid gap-3 ${visuals ? "sm:grid-cols-3" : ""}`);
}

export function keyboard(entry) {
  if (!entry.keyboard?.length) return "";
  const keys = (k) => k.split(" ").map((x) => `<kbd>${esc(x)}</kbd>`).join(" ");
  return field("keyboard", `<table class="w-full text-sm"><tbody>${entry.keyboard.map(([k, d]) =>
    `<tr class="border-b border-line"><td class="w-28 py-1.5 pr-3 align-top">${keys(k)}</td><td class="py-1.5">${esc(d)}</td></tr>`).join("")}</tbody></table>`);
}

export const a11y = (entry) =>
  entry.a11y ? field("accessibility notes", `<p class="text-sm">${rich(entry.a11y)}</p>`) : "";

export function timeline(entry) {
  if (!entry.timeline?.length) return "";
  return field("timeline", entry.timeline.map(([y, t]) =>
    `<li class="grid grid-cols-[3.5rem_1fr] gap-2"><b class="tabular-nums">${esc(y)}</b><span>${esc(t)}</span></li>`).join(""),
    "grid gap-1.5 text-sm", { tag: "ol" });
}

export const anecdoteShort = (entry, cls = "") =>
  entry.anecdoteShort ? field("anecdote (short)", `<p>${esc(entry.anecdoteShort)}</p>`, cls) : "";

export const anecdoteLong = (entry, cls = "") =>
  entry.anecdoteLong ? field("anecdote (long)", `<p class="font-serif text-[1.05rem] leading-relaxed">${esc(entry.anecdoteLong)}</p>`, cls) : "";

export function references(entry) {
  if (!entry.references?.length) return "";
  return field("references (name used · source)", `<table class="w-full text-sm"><thead><tr class="text-left text-xs text-muted">
      <th class="py-1 pr-3 font-medium">Calls it</th><th class="py-1 font-medium">Source</th></tr></thead><tbody>
      ${entry.references.map((r) => `<tr class="border-t border-line"><td class="py-1.5 pr-3 align-top">${esc(r.calls)}</td>
        <td class="py-1.5"><a class="text-accent underline-offset-2 hover:underline" href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.title)}</a></td></tr>`).join("")}
    </tbody></table>`);
}

export function related(entry, prototype) {
  if (!entry.related?.length) return "";
  return field("related entries", `<div class="flex flex-wrap gap-1.5">${entry.related.map((r) => r.slug
    ? `<a data-nav href="${href({ prototype, entry: r.slug })}" class="rounded-full border border-accent px-2.5 py-0.5 text-sm text-accent hover:bg-accent-soft">${esc(r.name)}</a>`
    : chip(r.name, "text-muted")).join("")}</div>`);
}

export const copyPromptButton = (entry, cls = "") =>
  field("brief sentence → copy prompt", `<button type="button" data-copy-prompt="${entry.slug}" title="Copies a prompt built from this entry, including: ${esc(entry.brief ?? entry.oneLiner)}"
    class="inline-flex items-center gap-1.5 rounded-lg bg-ink px-3 py-1.5 text-sm font-medium text-paper hover:opacity-90">
    <span aria-hidden="true">⧉</span><span data-label>Copy prompt</span></button>`, `grid ${cls}`);

// A section heading in the small-caps style the dictionary page uses.
export const heading = (id, text) =>
  `<h2 id="${id}" class="mb-3 text-xs font-semibold uppercase tracking-widest text-muted">${esc(text)}</h2>`;
