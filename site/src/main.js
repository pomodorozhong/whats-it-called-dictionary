import "./styles/main.css";
import "./lib/copy.js";
import { bySlug } from "./data/entries.js";
import { getState, setRenderer } from "./lib/router.js";
import * as layout from "./layouts/modal-card.js";

const app = document.getElementById("app");

function render(state) {
  document.documentElement.classList.toggle("show-fields", state.fields);
  app.innerHTML = layout.render(state);
  layout.hydrate(app, state);
  document.title = state.entry ? `${bySlug[state.entry].name} · What's it called?` : "What's it called?";
}

setRenderer(render);
render(getState());
