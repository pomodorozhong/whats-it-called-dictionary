// URL state: ?entry=<slug>, plus ?fixtures=<n> kept on every link. Links marked data-nav change it without a reload.
import { bySlug } from "../data/entries.js";
import { fixtures } from "./flags.js";

let onChange = () => {};
let state = read(location.search);

export const getState = () => state;
export const setRenderer = (fn) => { onChange = fn; };

// entry is null when none is picked: phones then show the list, wide screens the first entry.
function read(search) {
  const params = new URLSearchParams(search);
  let entry = params.get("entry");
  if (entry && !bySlug[entry]) entry = null;
  return { entry };
}

export function href(next) {
  const s = { ...state, ...next };
  const params = new URLSearchParams();
  if (fixtures) params.set("fixtures", String(fixtures));
  if (s.entry) params.set("entry", s.entry);
  const query = params.toString();
  return query ? `?${query}` : location.pathname;
}

export function go(next, { replace = false } = {}) {
  const url = href(next);
  state = read(url.startsWith("?") ? url : "");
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
  const params = new URLSearchParams(a.getAttribute("href").split("?")[1] ?? "");
  go({ entry: params.get("entry") });
});
