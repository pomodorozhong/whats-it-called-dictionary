// Section blocks shared by the layouts. Each returns "" when its field is missing.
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

export function quickFacts(entry) {
  const rows = [["Used in", entry.usedIn], ["Built on", entry.builtOn]].filter(([, v]) => v);
  if (!rows.length) return "";
  return field("quick facts", rows.map(([k, v]) => `<dt class="text-muted">${k}</dt><dd>${rich(v)}</dd>`).join(""),
    "grid grid-cols-[max-content_1fr] gap-x-4 gap-y-1 text-sm", { tag: "dl" });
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

// Related items with a diff are look-alikes: terms easily confused with this one.
export const lookalikes = (entry) => (entry.related ?? []).filter((r) => r.diff);

const relatedName = (r) => (r.slug
  ? `<a data-nav href="${href({ entry: r.slug })}" class="text-accent underline-offset-2 hover:underline">${esc(r.name)}</a>`
  : esc(r.name));

// Look-alikes first, each with how it differs, then the other related terms as chips.
export function related(entry) {
  if (!entry.related?.length) return "";
  const diffs = lookalikes(entry);
  const rest = entry.related.filter((r) => !r.diff);
  const list = diffs.length
    ? `<ul class="grid gap-2 text-sm">${diffs.map((r) => `<li><b>${relatedName(r)}:</b> ${rich(r.diff)}</li>`).join("")}</ul>`
    : "";
  const chips = rest.length
    ? `<div class="flex flex-wrap gap-1.5">${rest.map((r) => r.slug
      ? `<a data-nav href="${href({ entry: r.slug })}" class="rounded-full border border-accent px-2.5 py-0.5 text-sm text-accent hover:bg-accent-soft">${esc(r.name)}</a>`
      : chip(r.name, "text-muted")).join("")}</div>`
    : "";
  return field("related entries", list + chips, "grid gap-3");
}

export const copyPromptButton = (entry, cls = "") =>
  field("brief sentence → copy prompt", `<button type="button" data-copy-prompt="${entry.slug}" title="Copies a prompt built from this entry, including: ${esc(entry.brief ?? entry.oneLiner)}"
    class="inline-flex items-center gap-1.5 rounded-lg bg-ink px-3 py-1.5 text-sm font-medium text-paper hover:opacity-90">
    <span aria-hidden="true">⧉</span><span data-label>Copy prompt</span></button>`, `grid ${cls}`);

// A section heading in the small-caps style the dictionary page uses.
export const heading = (id, text) =>
  `<h2 id="${id}" class="mb-3 text-xs font-semibold uppercase tracking-widest text-muted">${esc(text)}</h2>`;
