import "./styles/main.css";
import "./lib/copy.js";
import { bySlug } from "./data/entries.js";
import { getState, setRenderer, PROTOTYPES } from "./lib/router.js";
import { hydrateVisuals } from "./components/visual.js";
import * as masterDetail from "./layouts/master-detail.js";
import * as demoFirst from "./layouts/prototypes/demo-first.js";
import * as modalCard from "./layouts/prototypes/modal-card.js";

// 0 is the default layout; the others show only with ?prototype=<n>.
const LAYOUTS = { 0: masterDetail, 1: demoFirst, 2: modalCard };
const app = document.getElementById("app");
let last = null;

function render(state) {
  const layout = LAYOUTS[state.prototype];
  const prototype = state.prototype !== 0;
  document.documentElement.classList.toggle("show-fields", state.fields);
  app.innerHTML = layout.render(state);
  layout.hydrate(app, state);
  // The prototype layouts start their own visuals; this covers the default one.
  if (state.prototype === 0) hydrateVisuals(app);

  if (prototype) {
    const entry = state.entry ? bySlug[state.entry].name : null;
    document.title = `${entry ? `${entry} · ` : ""}Prototype ${state.prototype}: ${PROTOTYPES[state.prototype]}`;
  } else {
    document.title = state.entry ? `${masterDetail.shownEntry(state).name} · What's it called?` : "What's it called?";
  }
  // Scroll to the top on a new page, but not when a modal opens or closes over the grid.
  if (last && state.prototype !== 2 && (last.prototype !== state.prototype || last.entry !== state.entry)) scrollTo(0, 0);
  last = state;
}

setRenderer(render);
render(getState());
