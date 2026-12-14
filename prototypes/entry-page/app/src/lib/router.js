// URL state: ?prototype=1|2|3&entry=<slug>. Links marked data-nav change it without a reload.
import { entries, bySlug } from "../data/entries.js";

export const PROTOTYPES = {
  1: "Dictionary page",
  2: "Demo first",
  3: "Modal card",
};

let onChange = () => {};
let state = read(location.search);

export const getState = () => state;
export const setRenderer = (fn) => { onChange = fn; };

function read(search) {
  const params = new URLSearchParams(search);
  let prototype = Number(params.get("prototype"));
  if (!PROTOTYPES[prototype]) prototype = 1;
  let entry = params.get("entry");
  if (entry && !bySlug[entry]) entry = null;
  // Prototypes 1 and 2 always show an entry; prototype 3 shows the grid when none is open.
  if (!entry && prototype !== 3) entry = entries[0].slug;
  return { prototype, entry };
}

export function href(next) {
  const s = { ...state, ...next };
  const params = new URLSearchParams({ prototype: String(s.prototype) });
  if (s.entry) params.set("entry", s.entry);
  return `?${params}`;
}

export function go(next, { replace = false } = {}) {
  const url = href(next);
  state = read(url);
  try {
    history[replace ? "replaceState" : "pushState"](null, "", url);
  } catch {
    // Some file viewers block history changes; the in-memory state still switches.
  }
  onChange(state);
}

addEventListener("popstate", () => {
  state = read(location.search);
  onChange(state);
});

// Intercept in-app links so switching never reloads the page.
document.addEventListener("click", (e) => {
  const a = e.target.closest("a[data-nav]");
  if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
  e.preventDefault();
  const params = new URLSearchParams(a.getAttribute("href"));
  go({ prototype: Number(params.get("prototype")) || state.prototype, entry: params.get("entry") });
});
