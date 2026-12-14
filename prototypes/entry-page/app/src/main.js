import "./styles/main.css";
import "./lib/copy.js";
import { bySlug } from "./data/entries.js";
import { getState, setRenderer, PROTOTYPES } from "./lib/router.js";
import { prototypeBar, hydrateBar, applyFieldToggle } from "./components/prototype-bar.js";
import { hydrateVisuals } from "./components/visual.js";
import * as dictionaryPage from "./layouts/dictionary-page.js";
import * as demoFirst from "./layouts/demo-first.js";
import * as modalCard from "./layouts/modal-card.js";

const LAYOUTS = { 1: dictionaryPage, 2: demoFirst, 3: modalCard };
const app = document.getElementById("app");
let last = null;

function render(state) {
  const layout = LAYOUTS[state.prototype];
  app.innerHTML = prototypeBar(state) + layout.render(state);
  hydrateBar(app);
  layout.hydrate(app, state);
  // Layouts 2 and 3 start their own visuals; this covers the rest.
  if (state.prototype === 1) hydrateVisuals(app);

  const entry = state.entry ? bySlug[state.entry].name : null;
  document.title = `${entry ? `${entry} · ` : ""}Prototype ${state.prototype}: ${PROTOTYPES[state.prototype]}`;
  // Scroll to the top on a new page, but not when a modal opens or closes over the grid.
  if (last && state.prototype !== 3 && (last.prototype !== state.prototype || last.entry !== state.entry)) scrollTo(0, 0);
  last = state;
}

applyFieldToggle();
setRenderer(render);
render(getState());
