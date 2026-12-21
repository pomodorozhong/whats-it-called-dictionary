// The site's layout: a browse grid of cards; an entry opens as a modal over it (a sheet on phones).
// The brief sentence lives behind a "Copy prompt" button.
import { entries, bySlug, categories } from "../data/entries.js";
import { href, go } from "../lib/router.js";
import { esc, field } from "../lib/html.js";
import { visual, thumb, hydrateVisuals } from "../components/visual.js";
import * as s from "../components/sections.js";
import * as m from "../components/mockup-sections.js";

// Grid filters survive opening and closing entries.
let query = "";
let category = "";
let lastOpened = null;

const matches = (e) =>
  (!category || e.category === category) &&
  `${e.name} ${e.oneLiner} ${(e.aliases ?? []).join(" ")}`.toLowerCase().includes(query.toLowerCase());

function cards() {
  const shown = entries.filter(matches);
  if (!shown.length) return `<p class="col-span-full py-10 text-center text-muted">No terms match.</p>`;
  return shown.map((e) => `<a data-nav data-card="${e.slug}" href="${href({ entry: e.slug })}"
      class="grid gap-2 rounded-xl border border-line bg-paper p-3 hover:border-accent focus-visible:outline-2 focus-visible:outline-accent">
      ${thumb(e)}<b>${esc(e.name)}${m.mockupBadge(e, "ml-1.5 align-middle")}</b><span class="text-sm text-muted">${esc(e.oneLiner)}</span></a>`).join("");
}

const fold = (title, body, open = false) => (body.trim()
  ? `<details ${open ? "open" : ""} class="group border-t border-line pt-3">
      <summary class="flex cursor-pointer items-center justify-between font-semibold">${title}<span class="text-muted group-open:hidden">+</span><span class="hidden text-muted group-open:inline">–</span></summary>
      <div class="mt-3 grid gap-3">${body}</div></details>`
  : "");

function modal(e) {
  const i = entries.indexOf(e);
  const prev = entries[(i - 1 + entries.length) % entries.length];
  const next = entries[(i + 1) % entries.length];
  const btn = "rounded-md border border-line px-2 py-1 text-sm hover:bg-fill";
  return `<dialog class="entry-modal m-0 mt-auto w-full max-w-none overflow-hidden rounded-t-2xl bg-paper p-0 text-ink shadow-2xl sm:m-auto sm:max-w-3xl sm:rounded-2xl"
      aria-labelledby="entry-title" style="max-height: min(92dvh, 900px)">
    <div class="flex max-h-[inherit] flex-col">
      <div class="flex flex-wrap items-center justify-between gap-2 border-b border-line px-4 py-2 text-sm">
        <span class="text-muted">${esc(e.category)} · ${i + 1} of ${entries.length}</span>
        <div class="flex flex-wrap gap-1.5">
          <a data-nav href="${href({ entry: prev.slug })}" class="${btn}" aria-label="Previous: ${esc(prev.name)}">←</a>
          <a data-nav href="${href({ entry: next.slug })}" class="${btn}" aria-label="Next: ${esc(next.name)}">→</a>
          <button type="button" data-close class="${btn}" aria-label="Close">✕</button>
        </div>
      </div>
      <div class="overflow-y-auto pb-6">
        ${visual(e, { size: "hero" })}
        <div class="grid gap-4 px-5 pt-5">
          ${e.mockup ? field("mockup", `<p class="text-sm text-muted">${m.mockupBadge(e, "mr-1.5")}This entry tries out new fields; its format isn't settled.</p>`) : ""}
          <div class="flex flex-wrap items-start justify-between gap-3">
            <div class="grid gap-1">
              ${field("name", `<h2 id="entry-title" class="text-3xl font-semibold">${esc(e.name)}</h2>`)}
              ${e.aliases?.length ? field("aliases", `<p class="text-sm text-muted">also: ${esc(e.aliases.join(", "))}</p>`) : ""}
            </div>
            <div class="flex flex-wrap items-end gap-2">${s.copyPromptButton(e)}
              <button type="button" data-copy-link class="rounded-lg border border-line px-3 py-1.5 text-sm"><span data-label>Copy link</span></button></div>
          </div>
          ${field("one-liner", `<p class="text-lg">${esc(e.oneLiner)}</p>`)}
          ${s.anecdoteShort(e, "border-l-4 border-accent pl-3 font-serif")}
          ${fold("What it is", s.explanation(e), true)}
          ${fold("The rule", m.rule(e), true)}
          ${fold("Right and wrong", m.cases(e))}
          ${fold("Code", m.code(e))}
          ${fold("Keyboard &amp; accessibility", s.keyboard(e) + s.a11y(e))}
          ${fold("History &amp; story", s.timeline(e) + s.anecdoteLong(e))}
          ${fold("References &amp; naming", s.references(e))}
          ${s.related(e)}
        </div>
      </div>
    </div>
  </dialog>`;
}

export function render(state) {
  const chips = ["", ...categories].map((c) => `<button type="button" data-cat="${esc(c)}" aria-pressed="${c === category}"
      class="rounded-full border border-line bg-paper px-3 py-1 text-sm aria-pressed:border-ink aria-pressed:bg-ink aria-pressed:text-paper">${c ? esc(c) : "All"}</button>`).join("");
  return `<main class="mx-auto grid max-w-6xl gap-5 px-4 py-6">
      <div class="grid gap-1"><h1 class="text-2xl font-semibold">What's it called?</h1>
        <p class="text-muted">Niche UI terms, for when you know what something looks like but not its name.</p></div>
      <div class="flex flex-wrap items-center gap-2">
        <input data-grid-search type="search" value="${esc(query)}" placeholder="Describe it or type a name…" aria-label="Search terms"
          class="min-w-56 flex-1 rounded-lg border border-line bg-paper px-3 py-2 outline-none focus:border-accent">
        <div class="flex flex-wrap gap-1.5" role="group" aria-label="Category">${chips}</div>
      </div>
      <div data-grid class="grid grid-cols-[repeat(auto-fill,minmax(210px,1fr))] gap-3">${cards()}</div>
    </main>
    ${state.entry ? modal(bySlug[state.entry]) : ""}`;
}

export function hydrate(root, state) {
  const grid = root.querySelector("[data-grid]");
  root.querySelector("[data-grid-search]").addEventListener("input", (e) => { query = e.target.value; grid.innerHTML = cards(); });
  root.querySelectorAll("[data-cat]").forEach((b) => b.addEventListener("click", () => {
    category = b.dataset.cat;
    root.querySelectorAll("[data-cat]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    grid.innerHTML = cards();
  }));

  const dialog = root.querySelector("dialog");
  if (!dialog) {
    // Return focus to the card that was open, so keyboard users keep their place.
    if (lastOpened) root.querySelector(`[data-card="${lastOpened}"]`)?.focus();
    lastOpened = null;
    return;
  }
  lastOpened = state.entry;
  const close = () => go({ entry: null });
  dialog.addEventListener("cancel", (e) => { e.preventDefault(); close(); });
  dialog.addEventListener("click", (e) => { if (e.target === dialog) close(); }); // a click on the ::backdrop scrim
  dialog.querySelector("[data-close]").addEventListener("click", close);
  dialog.showModal();
  dialog.querySelector("[data-close]").focus();
  hydrateVisuals(dialog);
}
