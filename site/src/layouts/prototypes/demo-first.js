// Prototype 1: demo first. The visual stays pinned on the left and can switch to a look-alike;
// the facts sit in tabs on the right. The brief sentence lives behind a "Copy prompt" button.
import { entries, bySlug } from "../../data/entries.js";
import { href } from "../../lib/router.js";
import { esc, field } from "../../lib/html.js";
import { visual, comparePlaceholder, hydrateVisuals } from "../../components/visual.js";
import * as s from "../../components/sections.js";

// The open tab, kept when the same entry redraws (such as when field names are toggled).
let openTab = { entry: null, id: null };

function tabsFor(e) {
  const didYouKnow = e.anecdoteShort
    ? `<div class="rounded-xl bg-fill p-4">${field("anecdote (short)", `<b>Did you know?</b><p class="mt-1">${esc(e.anecdoteShort)}</p>`)}
        ${e.anecdoteLong ? `<button type="button" data-goto-tab="history" class="mt-2 text-sm text-accent hover:underline">Read the full story</button>` : ""}</div>`
    : "";
  const compare = s.lookalikes(e).length
    ? field("related entries with a diff (each switches the demo)", s.lookalikes(e).map((c, i) => `<button type="button" data-compare="${i}"
        class="rounded-lg border border-line bg-paper p-3 text-left text-sm hover:border-accent"><b>${esc(c.name)}</b>: ${esc(c.diff)}</button>`).join(""), "grid gap-2")
    : "";
  return [
    ["overview", "Overview", s.explanation(e) + s.quickFacts(e) + didYouKnow],
    ["compare", "Compare", compare],
    ["a11y", "Keyboard & a11y", s.keyboard(e) + s.a11y(e)],
    ["history", "History", s.timeline(e) + s.anecdoteLong(e)],
    ["refs", "References", s.references(e)],
  ].filter(([, , body]) => body.trim());
}

function stage(e) {
  const options = [`<button type="button" data-stage-pick="-1" aria-pressed="true" class="px-2.5 py-1 text-xs aria-pressed:bg-ink aria-pressed:text-paper">${esc(e.name)}</button>`,
    ...s.lookalikes(e).map((c, i) => `<button type="button" data-stage-pick="${i}" aria-pressed="false" class="px-2.5 py-1 text-xs aria-pressed:bg-ink aria-pressed:text-paper">vs ${esc(c.name)}</button>`)];
  return `<div class="flex flex-col gap-3 p-4 lg:sticky lg:top-0 lg:h-dvh">
    ${options.length > 1 ? `<div class="inline-flex flex-wrap self-start overflow-hidden rounded-lg border border-line bg-paper" role="group" aria-label="Compare with">${options.join("")}</div>` : ""}
    <div data-stage-main class="flex flex-1 flex-col">${visual(e, { size: "stage" })}</div>
    <div data-stage-compare hidden class="grid flex-1 place-items-center rounded-xl bg-fill p-6"></div>
  </div>`;
}

export function render(state) {
  const e = bySlug[state.entry];
  const tabs = tabsFor(e);
  const i = entries.indexOf(e);
  const prev = entries[(i - 1 + entries.length) % entries.length];
  const next = entries[(i + 1) % entries.length];
  return `<div class="grid min-h-dvh lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
    <div class="border-b border-line lg:border-b-0 lg:border-r">${stage(e)}</div>
    <div class="flex flex-col gap-5 bg-paper px-4 py-6 sm:px-8">
      <div class="grid gap-1">
        ${field("category", `<p class="text-sm text-muted">${esc(e.category)}</p>`)}
        ${field("name", `<h1 class="text-3xl font-semibold sm:text-4xl">${esc(e.name)}</h1>`)}
      </div>
      ${field("one-liner", `<p class="text-lg">${esc(e.oneLiner)}</p>`)}
      ${s.aliases(e, { limit: 5 })}
      <div class="flex flex-wrap items-end gap-2">${s.copyPromptButton(e)}
        <button type="button" data-copy-link class="rounded-lg border border-line px-3 py-1.5 text-sm"><span data-label>Copy link</span></button></div>
      <div>
        <div role="tablist" class="flex gap-1 overflow-x-auto border-b border-line">
          ${tabs.map(([id, label], n) => `<button type="button" role="tab" id="tab-${id}" aria-controls="panel-${id}" aria-selected="${n === 0}" tabindex="${n === 0 ? 0 : -1}" data-tab="${id}"
            class="whitespace-nowrap border-b-2 border-transparent px-3 py-2 text-sm text-muted aria-selected:border-ink aria-selected:text-ink">${label}</button>`).join("")}
        </div>
        ${tabs.map(([id, , body], n) => `<div role="tabpanel" id="panel-${id}" aria-labelledby="tab-${id}" data-panel="${id}" ${n === 0 ? "" : "hidden"} class="grid gap-4 pt-4">${body}</div>`).join("")}
      </div>
      ${s.related(e) ? `<div class="grid gap-2"><b class="text-sm">Related</b>${s.related(e)}</div>` : ""}
      <nav class="mt-auto flex justify-between border-t border-line pt-4 text-sm" aria-label="Other entries">
        <a data-nav href="${href({ entry: prev.slug })}" class="text-accent hover:underline">← ${esc(prev.name)}</a>
        <a data-nav href="${href({ entry: next.slug })}" class="text-accent hover:underline">${esc(next.name)} →</a>
      </nav>
    </div>
  </div>`;
}

export function hydrate(root, state) {
  const e = bySlug[state.entry];
  const tabs = [...root.querySelectorAll("[data-tab]")];
  const select = (id, focus = false) => {
    openTab = { entry: state.entry, id };
    tabs.forEach((t) => {
      const on = t.dataset.tab === id;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      if (on && focus) t.focus();
    });
    root.querySelectorAll("[data-panel]").forEach((p) => { p.hidden = p.dataset.panel !== id; });
  };
  tabs.forEach((t, n) => {
    t.addEventListener("click", () => select(t.dataset.tab));
    t.addEventListener("keydown", (ev) => {
      const step = { ArrowRight: 1, ArrowLeft: -1 }[ev.key];
      if (step) select(tabs[(n + step + tabs.length) % tabs.length].dataset.tab, true);
    });
  });
  root.querySelectorAll("[data-goto-tab]").forEach((b) => b.addEventListener("click", () => select(b.dataset.gotoTab, true)));
  if (openTab.entry === state.entry && tabs.some((t) => t.dataset.tab === openTab.id)) select(openTab.id);
  else if (tabs.length) select(tabs[0].dataset.tab);

  // Stage switch: the entry's own visual, or a placeholder for one of its look-alikes.
  const main = root.querySelector("[data-stage-main]");
  const cmp = root.querySelector("[data-stage-compare]");
  const pick = (i) => {
    root.querySelectorAll("[data-stage-pick]").forEach((b) => b.setAttribute("aria-pressed", String(Number(b.dataset.stagePick) === i)));
    main.hidden = i >= 0;
    cmp.hidden = i < 0;
    if (i >= 0) cmp.innerHTML = comparePlaceholder(s.lookalikes(e)[i].name, s.lookalikes(e)[i].diff);
  };
  root.querySelectorAll("[data-stage-pick]").forEach((b) => b.addEventListener("click", () => pick(Number(b.dataset.stagePick))));
  root.querySelectorAll("[data-compare]").forEach((b) => b.addEventListener("click", () => pick(Number(b.dataset.compare))));
  hydrateVisuals(main);
}
