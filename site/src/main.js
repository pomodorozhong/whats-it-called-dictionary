import "./styles/main.css";
import "./lib/copy.js";
import { bySlug } from "./data/entries.js";
import { getState, setRenderer } from "./lib/router.js";
import { prototype3d } from "./lib/flags.js";
import * as layout from "./layouts/modal-card.js";
import { mountPrototype } from "./prototypes-3d/index.js";

const app = document.getElementById("app");
// A prototype keeps its page between navigations, so its search box never loses focus or text.
const showPrototype = prototype3d && mountPrototype(app, prototype3d);

function render(state) {
  document.documentElement.classList.toggle("show-fields", state.fields);
  if (showPrototype) {
    showPrototype(state);
  } else {
    app.innerHTML = layout.render(state);
    layout.hydrate(app, state);
  }
  document.title = state.entry ? `${bySlug[state.entry].name} · What's it called?` : "What's it called?";
}

setRenderer(render);
render(getState());
