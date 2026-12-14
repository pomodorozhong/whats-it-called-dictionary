// The dark bar at the top: switch prototype, switch entry, show or hide field names.
import { entries } from "../data/entries.js";
import { PROTOTYPES, href, go } from "../lib/router.js";
import { esc } from "../lib/html.js";

const KEY = "entryProto.showFields";

export function prototypeBar(state) {
  const tabs = Object.entries(PROTOTYPES).map(([n, label]) => {
    const current = Number(n) === state.prototype;
    return `<a data-nav href="${href({ prototype: Number(n) })}" ${current ? 'aria-current="page"' : ""}
      class="rounded-md px-2 py-1 ${current ? "bg-paper text-ink" : "text-paper/70 hover:text-paper"}">${n} · ${esc(label)}</a>`;
  }).join("");
  const options = `${state.prototype === 3 ? `<option value="">(grid only)</option>` : ""}${entries.map((e) =>
    `<option value="${e.slug}" ${e.slug === state.entry ? "selected" : ""}>${esc(e.name)}</option>`).join("")}`;
  return `<header class="sticky top-0 z-40 flex flex-wrap items-center gap-x-4 gap-y-2 bg-ink px-4 py-2 text-sm text-paper">
    <strong class="font-semibold">Entry page prototype</strong>
    <nav class="flex flex-wrap gap-1" aria-label="Prototype">${tabs}</nav>
    <label class="flex items-center gap-1.5 text-paper/80">Entry
      <select data-entry-select class="rounded-md border border-paper/30 bg-ink px-1.5 py-0.5 text-paper">${options}</select></label>
    <label class="ml-auto flex cursor-pointer items-center gap-1.5 text-paper/80">
      <input type="checkbox" data-fields-toggle ${showingFields() ? "checked" : ""}> Show field names</label>
  </header>`;
}

function showingFields() {
  try { return localStorage.getItem(KEY) === "1"; } catch { return false; }
}

export function applyFieldToggle() {
  document.documentElement.classList.toggle("show-fields", showingFields());
}

export function hydrateBar(root) {
  root.querySelector("[data-entry-select]")?.addEventListener("change", (e) => go({ entry: e.target.value || null }));
  root.querySelector("[data-fields-toggle]")?.addEventListener("change", (e) => {
    try { localStorage.setItem(KEY, e.target.checked ? "1" : "0"); } catch {}
    document.documentElement.classList.toggle("show-fields", e.target.checked);
  });
}
