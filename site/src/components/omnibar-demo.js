// Omnibar visual: "annotated" is a labelled still; "try" is a working combobox.
import { esc } from "../lib/html.js";

const PAGES = [
  { label: "Settings", url: "settings.example.com" },
  { label: "Billing", url: "example.com/billing" },
  { label: "Profile", url: "example.com/profile" },
  { label: "Help centre", url: "help.example.com" },
];
const COMMANDS = ["Set theme: dark", "Set theme: light", "Open settings", "New document", "Sign out"];

const ICON = { address: "🌐", page: "📄", search: "🔍", command: "›" };
let uid = 0;

function suggestions(q) {
  const query = q.trim();
  if (!query) return [];
  const lower = query.toLowerCase();
  if (lower.startsWith(">")) {
    const rest = lower.slice(1).trim();
    return COMMANDS.filter((c) => c.toLowerCase().includes(rest)).map((c) => ({ kind: "command", group: "Commands", text: c }));
  }
  const out = [];
  if (/^[^\s]+\.[a-z]{2,}(\/\S*)?$/i.test(query)) out.push({ kind: "address", group: "Go to", text: query });
  for (const p of PAGES) {
    if (p.label.toLowerCase().includes(lower) || p.url.includes(lower)) out.push({ kind: "page", group: "Pages", text: p.url, sub: p.label });
  }
  out.push({ kind: "search", group: "Search", text: `Search for “${query}”` });
  for (const c of COMMANDS) if (c.toLowerCase().includes(lower)) out.push({ kind: "command", group: "Commands", text: c });
  return out;
}

function listHtml(items, active, id, annotated) {
  let group = null;
  let num = 0;
  return items.map((it, i) => {
    let head = "";
    if (it.group !== group) {
      group = it.group;
      num += 1;
      head = `<li role="presentation" class="px-3 pt-2 pb-0.5 text-[11px] uppercase tracking-wide text-muted">${esc(group)}</li>`;
    }
    const callout = annotated ? `<span class="ml-auto text-[11px] font-semibold text-accent">${"①②③④"[num - 1] ?? ""} ${it.kind}</span>` : `<span class="ml-auto text-[11px] text-muted">${it.kind}</span>`;
    return `${head}<li role="option" id="${id}-opt-${i}" data-i="${i}" aria-selected="${i === active}"
      class="flex cursor-pointer items-center gap-2 px-3 py-1.5 ${i === active ? "bg-accent-soft" : ""}">
      <span class="w-4 text-center">${ICON[it.kind]}</span>
      <span class="truncate">${esc(it.text)}${it.sub ? ` <span class="text-muted">· ${esc(it.sub)}</span>` : ""}</span>${callout}</li>`;
  }).join("");
}

export function renderOmnibar(stage, mode) {
  const id = `omni-${++uid}`;
  const annotated = mode === "annotated";
  const startQuery = annotated ? "set" : "";
  stage.innerHTML = `
    <div class="w-full max-w-md text-sm">
      <label for="${id}" class="sr-only">Search or type a command</label>
      <input id="${id}" type="text" autocomplete="off" spellcheck="false" value="${startQuery}" ${annotated ? "readonly tabindex=\"-1\"" : ""}
        role="combobox" aria-autocomplete="list" aria-controls="${id}-list" aria-expanded="false"
        placeholder="Search, type an address, or > for commands"
        class="w-full rounded-t-lg border-2 border-accent bg-paper px-3 py-2 text-ink outline-none placeholder:text-muted">
      <ul id="${id}-list" role="listbox" class="hidden max-h-64 overflow-auto rounded-b-lg border border-t-0 border-line bg-paper py-1"></ul>
      <p data-result class="mt-3 min-h-5 text-xs text-muted">${annotated ? "① page or address &nbsp; ② search &nbsp; ③ command: one list, labelled by kind" : "Try “set”, “bill”, “example.org” or “&gt; theme”."}</p>
    </div>`;

  const input = stage.querySelector("input");
  const list = stage.querySelector("ul");
  const result = stage.querySelector("[data-result]");
  let items = [];
  let active = 0;

  function draw() {
    items = suggestions(input.value);
    const open = items.length > 0;
    list.classList.toggle("hidden", !open);
    input.setAttribute("aria-expanded", String(open));
    active = Math.min(active, Math.max(items.length - 1, 0));
    list.innerHTML = listHtml(items, active, id, annotated);
    if (open) input.setAttribute("aria-activedescendant", `${id}-opt-${active}`);
    else input.removeAttribute("aria-activedescendant");
  }

  function accept(i) {
    const it = items[i];
    if (!it) return;
    const verb = { address: "Would open", page: "Would open", search: "Would search the web for", command: "Would run" }[it.kind];
    result.textContent = `${verb}: ${it.kind === "search" ? input.value.trim() : it.text}`;
    list.classList.add("hidden");
    input.setAttribute("aria-expanded", "false");
  }

  draw();
  if (annotated) return;

  input.addEventListener("input", () => { active = 0; result.textContent = ""; draw(); });
  input.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!items.length) return;
      active = (active + (e.key === "ArrowDown" ? 1 : -1) + items.length) % items.length;
      draw();
    } else if (e.key === "Enter") {
      e.preventDefault();
      accept(active);
    } else if (e.key === "Escape") {
      // Esc closes the list, then clears the input. Only once there's nothing left to dismiss does it
      // reach a surrounding modal: preventDefault, not just stopPropagation, keeps a <dialog> open.
      const open = !list.classList.contains("hidden");
      if (!open && !input.value) return;
      e.preventDefault();
      e.stopPropagation();
      if (open) { list.classList.add("hidden"); input.setAttribute("aria-expanded", "false"); }
      else { input.value = ""; result.textContent = ""; draw(); }
    }
  });
  list.addEventListener("mousedown", (e) => {
    const li = e.target.closest("[data-i]");
    if (!li) return;
    e.preventDefault();
    accept(Number(li.dataset.i));
  });
}

export function omnibarThumb() {
  return `<div class="w-4/5 text-[9px] leading-tight">
    <div class="rounded-t border border-accent bg-paper px-1.5 py-1">set▍</div>
    <div class="rounded-b border border-t-0 border-line bg-paper">
      <div class="bg-accent-soft px-1.5 py-0.5">🌐 settings.example.com</div>
      <div class="px-1.5 py-0.5">🔍 Search for “set”</div>
      <div class="px-1.5 py-0.5">› Set theme: dark</div>
    </div></div>`;
}
