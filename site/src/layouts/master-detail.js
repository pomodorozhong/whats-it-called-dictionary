// The default layout: master-detail. The list of terms (the master) stays in a column on the left,
// and the picked entry (the detail) fills the rest. On narrow screens only one pane shows at a time:
// the list until a term is picked, then the entry with a link back to the list.
import { entries, bySlug, categories } from "../data/entries.js";
import { href } from "../lib/router.js";
import { esc, field } from "../lib/html.js";
import { visual } from "../components/visual.js";
import * as s from "../components/sections.js";
import * as m from "../components/mockup-sections.js";

const wide = matchMedia("(min-width: 1024px)");

// Kept across renders so picking a term doesn't clear the filter or move focus out of the list.
let filter = "";
let focusInList = false;
// The entry shown before this render (undefined before the first one), to move focus only on navigation.
let prevEntry;
// On phones, where the list was scrolled to, so coming back to it from an entry lands in the same place.
let listScroll = 0;
let phoneList = null;
addEventListener("scroll", () => {
  if (phoneList?.isConnected && !wide.matches) listScroll = scrollY;
}, { passive: true });

// aria-current marks the shown entry, except on phones before one is picked, where no entry shows.
let syncCurrent = () => {};
wide.addEventListener("change", () => syncCurrent());

// The entry the detail pane shows: the picked one, or the first one when none is picked.
export const shownEntry = (state) => bySlug[state.entry] ?? entries[0];

function termList(state, shown) {
  const groups = categories.map((cat) => {
    const items = entries.filter((e) => e.category === cat).map((e) => {
      const current = e.slug === shown.slug;
      return `<li data-term="${esc(`${e.name} ${(e.aliases ?? []).join(" ")}`.toLowerCase())}">
        <a data-nav data-term-link data-slug="${esc(e.slug)}" href="${href({ entry: e.slug })}" ${current ? 'data-shown aria-current="page"' : ""}
          class="block rounded-md px-2 py-1.5 lg:py-1 ${current ? "lg:bg-accent-soft lg:font-medium lg:text-accent" : ""} text-ink hover:bg-fill">
          ${esc(e.name)}${m.mockupBadge(e, "ml-1 align-middle")}<span class="block text-xs text-muted lg:hidden">${esc(e.oneLiner)}</span></a></li>`;
    }).join("");
    return `<li data-group><p class="px-2 pb-1 pt-3 text-[11px] font-semibold uppercase tracking-widest text-muted">${esc(cat)}</p><ul>${items}</ul></li>`;
  }).join("");
  return `<nav aria-label="All terms" class="${state.entry ? "max-lg:hidden" : ""} min-w-0 border-line px-4 py-4 lg:sticky lg:top-0 lg:h-dvh lg:overflow-y-auto lg:border-r lg:py-6">
    <a href="${href({ entry: null })}" data-nav class="block px-2 font-serif text-xl font-semibold">What's it called?</a>
    <p class="px-2 pt-1 text-sm text-muted">A dictionary of UI terms, for when you know what something looks like but not what it's called.</p>
    <input data-term-filter type="search" placeholder="Filter terms" aria-label="Filter terms" value="${esc(filter)}"
      class="mt-4 w-full rounded-lg border border-line bg-paper px-3 py-1.5 text-sm outline-none focus:border-accent">
    <ul class="mt-1 text-sm">${groups}</ul>
    <p data-no-terms hidden class="px-2 pt-3 text-sm text-muted">No matching terms.</p>
  </nav>`;
}

const section = (id, title, body) => (body.trim() ? `<section class="mt-8 border-t border-line pt-8">${s.heading(id, title)}<div class="grid gap-3">${body}</div></section>` : "");

function brief(entry) {
  if (!entry.brief) return "";
  return field("brief sentence", `<p class="flex-1 text-[1.05rem]">“${esc(entry.brief)}”</p>
    <button type="button" data-copy-text="${esc(entry.brief)}" class="shrink-0 rounded-md border border-line bg-paper px-2.5 py-1 text-sm">Copy</button>`,
    "flex items-start gap-3 rounded-r-lg border-l-4 border-accent bg-fill px-4 py-3");
}

function detail(state, e) {
  return `<main class="${state.entry ? "" : "max-lg:hidden"} min-w-0 px-4 py-4 lg:px-10 lg:py-6">
    <a data-nav href="${href({ entry: null })}" class="mb-3 inline-flex items-center gap-1 text-sm text-accent lg:hidden">
      <span aria-hidden="true">‹</span> All terms</a>
    <article class="mx-auto max-w-3xl rounded-2xl border border-line bg-paper p-5 sm:p-8">
      ${visual(e)}
      <header class="mt-6 grid gap-3">
        ${e.mockup ? field("mockup", `<p class="text-sm text-muted">${m.mockupBadge(e, "mr-1.5")}This entry tries out new fields; its format isn't settled.</p>`) : ""}
        ${field("name", `<h1 data-entry-heading tabindex="-1" class="font-serif text-4xl font-semibold outline-none sm:text-5xl">${esc(e.name)}</h1>`)}
        ${field("category", `<p class="italic text-muted">${esc(e.category)}</p>`)}
        ${s.aliases(e)}
        ${field("one-liner", `<p class="text-xl">${esc(e.oneLiner)}</p>`)}
      </header>
      ${section("what", "What it is", s.explanation(e))}
      ${section("rule", "The rule", m.rule(e))}
      ${section("cases", "Right and wrong", m.cases(e))}
      ${section("brief", "Say it in a brief", brief(e))}
      ${section("code", "Code", m.code(e))}
      ${section("a11y", "Keyboard & accessibility", s.keyboard(e) + s.a11y(e))}
      ${section("history", "History", s.timeline(e))}
      ${section("anecdote", "Anecdote", e.anecdoteLong ? s.anecdoteLong(e) : s.anecdoteShort(e))}
      ${section("refs", "References & naming", s.references(e))}
      ${section("related", "Related terms", s.related(e))}
    </article>
  </main>`;
}

export function render(state) {
  const e = shownEntry(state);
  return `<div class="mx-auto grid max-w-7xl lg:grid-cols-[260px_minmax(0,1fr)]">
    ${termList(state, e)}
    ${detail(state, e)}
  </div>`;
}

function applyFilter(root) {
  const q = filter.trim().toLowerCase();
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
}

export function hydrate(root, state) {
  applyFilter(root);
  root.querySelector("[data-term-filter]").addEventListener("input", (ev) => {
    filter = ev.target.value;
    applyFilter(root);
  });

  // Up and Down move through the visible terms; picking one keeps focus in the list on wide screens.
  const list = root.querySelector("nav[aria-label='All terms']");
  list.addEventListener("keydown", (ev) => {
    if (ev.key !== "ArrowDown" && ev.key !== "ArrowUp") return;
    const links = [...list.querySelectorAll("[data-term-link]")].filter((a) => !a.closest("[hidden]"));
    if (!links.length) return;
    ev.preventDefault();
    const i = links.indexOf(document.activeElement);
    const next = ev.key === "ArrowDown" ? Math.min(i + 1, links.length - 1) : i < 0 ? links.length - 1 : Math.max(i - 1, 0);
    links[next].focus();
  });
  list.addEventListener("click", (ev) => {
    if (!ev.target.closest("[data-term-link]")) return;
    focusInList = true;
    if (!wide.matches && !state.entry) listScroll = scrollY;
  });

  const shown = root.querySelector("[data-shown]");
  syncCurrent = () => {
    if (!shown.isConnected) return;
    if (state.entry || wide.matches) shown.setAttribute("aria-current", "page");
    else shown.removeAttribute("aria-current");
  };
  syncCurrent();

  // Focus: picking a term on wide screens keeps it in the list. Otherwise opening an entry moves it
  // to the entry's heading, and going back to the list moves it to the term that was shown.
  const moved = prevEntry !== undefined && prevEntry !== state.entry;
  let term = null;
  if (focusInList && wide.matches) shown.focus({ preventScroll: true });
  else if (moved && state.entry) root.querySelector("[data-entry-heading]")?.focus({ preventScroll: true });
  else if (moved) {
    term = (prevEntry && !wide.matches && root.querySelector(`[data-slug="${CSS.escape(prevEntry)}"]`)) || shown;
    term.focus({ preventScroll: true });
  }

  // Phones showing the list: go back to where it was scrolled, keeping the focused term in view.
  // This runs after the caller's scroll to the top, which comes once this render finishes.
  phoneList = !state.entry && !wide.matches ? list : null;
  if (phoneList && prevEntry !== undefined) {
    queueMicrotask(() => {
      scrollTo(0, listScroll);
      const box = term?.getBoundingClientRect();
      if (box && (box.top < 0 || box.bottom > innerHeight)) term.scrollIntoView({ block: "center" });
    });
  }
  focusInList = false;
  prevEntry = state.entry;
}
