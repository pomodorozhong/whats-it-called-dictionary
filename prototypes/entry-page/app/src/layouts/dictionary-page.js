// Prototype 1: a dictionary page. A list of every term on the left; the entry reads top to bottom,
// starting with the visual and then the name.
import { entries, bySlug, categories } from "../data/entries.js";
import { href } from "../lib/router.js";
import { esc, field } from "../lib/html.js";
import { visual } from "../components/visual.js";
import * as s from "../components/sections.js";

function termList(state) {
  const groups = categories.map((cat) => {
    const items = entries.filter((e) => e.category === cat).map((e) => {
      const current = e.slug === state.entry;
      return `<li data-term="${esc(`${e.name} ${(e.aliases ?? []).join(" ")}`.toLowerCase())}">
        <a data-nav href="${href({ entry: e.slug })}" ${current ? 'aria-current="page"' : ""}
          class="block rounded-md px-2 py-1 ${current ? "bg-accent-soft font-medium text-accent" : "text-ink hover:bg-fill"}">${esc(e.name)}</a></li>`;
    }).join("");
    return `<li data-group><p class="px-2 pb-1 pt-3 text-[11px] font-semibold uppercase tracking-widest text-muted">${esc(cat)}</p><ul>${items}</ul></li>`;
  }).join("");
  return `<details data-terms open class="group lg:sticky lg:top-14 lg:self-start">
    <summary class="flex cursor-pointer items-center justify-between rounded-lg border border-line bg-paper px-3 py-2 text-sm font-medium lg:hidden">
      All terms (${entries.length}) <span class="text-muted group-open:rotate-180">▾</span></summary>
    <nav aria-label="All terms" class="mt-2 lg:mt-0">
      <input data-term-filter type="search" placeholder="Filter terms" aria-label="Filter terms"
        class="w-full rounded-lg border border-line bg-paper px-3 py-1.5 text-sm outline-none focus:border-accent">
      <ul class="mt-1 text-sm">${groups}</ul>
      <p data-no-terms hidden class="px-2 pt-3 text-sm text-muted">No matching terms.</p>
    </nav></details>`;
}

const section = (id, title, body) => (body.trim() ? `<section class="mt-8 border-t border-line pt-8">${s.heading(id, title)}<div class="grid gap-3">${body}</div></section>` : "");

function brief(entry) {
  if (!entry.brief) return "";
  return field("brief sentence", `<p class="flex-1 text-[1.05rem]">“${esc(entry.brief)}”</p>
    <button type="button" data-copy-text="${esc(entry.brief)}" class="shrink-0 rounded-md border border-line bg-paper px-2.5 py-1 text-sm">Copy</button>`,
    "flex items-start gap-3 rounded-r-lg border-l-4 border-accent bg-fill px-4 py-3");
}

export function render(state) {
  const e = bySlug[state.entry];
  const meta = [e.category, e.platforms?.join(", ")].filter(Boolean).join(" · ");
  return `<div class="mx-auto grid max-w-6xl gap-6 px-4 py-6 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-10">
    ${termList(state)}
    <article class="min-w-0 rounded-2xl border border-line bg-paper p-5 sm:p-8">
      ${visual(e)}
      <header class="mt-6 grid gap-3">
        ${field("name", `<h1 class="font-serif text-4xl font-semibold sm:text-5xl">${esc(e.name)}</h1>`)}
        ${field("category · platforms", `<p class="italic text-muted">${esc(meta)}</p>`)}
        ${s.aliases(e)}
        ${field("one-liner", `<p class="text-xl">${esc(e.oneLiner)}</p>`)}
      </header>
      ${section("what", "What it is", s.explanation(e) + s.whenToUse(e))}
      ${section("confused", "Easily confused with", s.confused(e))}
      ${section("brief", "Say it in a brief", brief(e))}
      ${section("a11y", "Keyboard & accessibility", s.keyboard(e) + s.a11y(e))}
      ${section("history", "History", s.timeline(e))}
      ${section("anecdote", "Anecdote", e.anecdoteLong ? s.anecdoteLong(e) : s.anecdoteShort(e))}
      ${section("refs", "References & naming", s.references(e))}
      ${section("related", "Related terms", s.related(e, 1))}
    </article>
  </div>`;
}

export function hydrate(root) {
  const details = root.querySelector("[data-terms]");
  // The term list starts collapsed on narrow screens and always shows on wide ones.
  const wide = matchMedia("(min-width: 1024px)");
  details.open = wide.matches;
  wide.addEventListener("change", () => { details.open = wide.matches; });

  root.querySelector("[data-term-filter]").addEventListener("input", (ev) => {
    const q = ev.target.value.trim().toLowerCase();
    let any = false;
    root.querySelectorAll("[data-group]").forEach((g) => {
      let groupHit = false;
      g.querySelectorAll("[data-term]").forEach((li) => {
        const hit = li.dataset.term.includes(q);
        li.hidden = !hit;
        groupHit ||= hit;
      });
      g.hidden = !groupHit;
      any ||= groupHit;
    });
    root.querySelector("[data-no-terms]").hidden = any;
  });
}
