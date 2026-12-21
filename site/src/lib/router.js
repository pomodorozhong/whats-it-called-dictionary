// URL state: ?entry=<slug>, ?fields=1 and ?prototype=1|2, plus ?fixtures=<n> and ?mockups=1 kept on every link.
// Links marked data-nav change it without a reload.
import { entries, bySlug } from "../data/entries.js";
import { fixtures, mockups } from "./flags.js";

// The layouts from the entry page prototype, shown only with ?prototype=<n>. 0 is the default layout.
export const PROTOTYPES = {
  1: "Demo first",
  2: "Modal card",
};

let onChange = () => {};
let state = read(location.search);

export const getState = () => state;
export const setRenderer = (fn) => { onChange = fn; };

// entry is null when none is picked: in the default layout phones then show the list and wide
// screens the first entry; prototype 2 shows its grid. fields tags each block with its entry field.
function read(search) {
  const params = new URLSearchParams(search);
  let prototype = Number(params.get("prototype"));
  if (!PROTOTYPES[prototype]) prototype = 0;
  let entry = params.get("entry");
  if (entry && !bySlug[entry]) entry = null;
  // Prototype 1 always shows an entry. One filled in here is not a pick, so links leave it out.
  const filled = !entry && prototype === 1;
  if (filled) entry = entries[0].slug;
  const fields = ["1", "true"].includes(params.get("fields"));
  return { prototype, entry, fields, filled };
}

export function href(next) {
  const s = { ...state, ...next };
  if (state.filled && !("entry" in next)) s.entry = null;
  const params = new URLSearchParams();
  if (s.prototype) params.set("prototype", String(s.prototype));
  if (fixtures) params.set("fixtures", String(fixtures));
  if (mockups) params.set("mockups", "1");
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
