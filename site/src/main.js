import "./styles/main.css";
import "./lib/copy.js";
import { getState, setRenderer } from "./lib/router.js";
import { hydrateVisuals } from "./components/visual.js";
import * as masterDetail from "./layouts/master-detail.js";

const app = document.getElementById("app");
let last = null;

function render(state) {
  document.documentElement.classList.toggle("show-fields", state.fields);
  app.innerHTML = masterDetail.render(state);
  masterDetail.hydrate(app, state);
  hydrateVisuals(app);

  const entry = masterDetail.shownEntry(state);
  document.title = state.entry ? `${entry.name} · What's it called?` : "What's it called?";
  if (last && last.entry !== state.entry) scrollTo(0, 0);
  last = state;
}

setRenderer(render);
render(getState());
