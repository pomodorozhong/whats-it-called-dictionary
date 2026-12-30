// URL state: ?entry=<slug>, ?fields=1 and, in a 3D prototype, ?view=grid for the opened cover;
// plus ?fixtures=<n>, ?mockups=1 and ?3d-prototype=<n> kept on every link.
// Links marked data-nav change it without a reload.
import { bySlug } from "../data/entries.js";
import { fixtures, mockups, prototype3d } from "./flags.js";

let onChange = () => {};
let state = read(location.search);

export const getState = () => state;
export const setRenderer = (fn) => { onChange = fn; };

// entry is null when none is picked, or the slug is unknown: the grid then shows with no entry open.
// fields tags each block with its entry field.
function read(search) {
  const params = new URLSearchParams(search);
  let entry = params.get("entry");
  if (entry && !bySlug[entry]) entry = null;
  const fields = ["1", "true"].includes(params.get("fields"));
  const view = prototype3d && params.get("view") === "grid" ? "grid" : null;
  return { entry, fields, view };
}

export function href(next) {
  const s = { ...state, ...next };
  const params = new URLSearchParams();
  if (prototype3d) params.set("3d-prototype", prototype3d);
  if (fixtures) params.set("fixtures", String(fixtures));
  if (mockups) params.set("mockups", "1");
  if (s.view) params.set("view", s.view);
  if (s.entry) params.set("entry", s.entry);
  if (s.fields) params.set("fields", "1");
  const query = params.toString();
  return query ? `?${query}` : location.pathname;
}

function navigate(url, { replace = false } = {}) {
  state = read(url.startsWith("?") ? url : "");
  try {
    history[replace ? "replaceState" : "pushState"](null, "", url);
  } catch {
    // Some file viewers block history changes; the in-memory state still switches.
  }
  onChange(state);
}

export const go = (next, options) => navigate(href(next), options);

addEventListener("popstate", () => {
  state = read(location.search);
  onChange(state);
});

// Intercept in-app links so switching never reloads the page.
document.addEventListener("click", (e) => {
  const a = e.target.closest("a[data-nav]");
  if (!a || e.metaKey || e.ctrlKey || e.shiftKey) return;
  e.preventDefault();
  navigate(a.getAttribute("href"));
});
