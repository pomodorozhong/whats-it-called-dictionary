// The 3D cover prototypes, by the number in ?3d-prototype=<n>.
import "./cover.css";
import "./wheel.css";
import "./foil.css";
import "./thumb-index.css";
import { Foil } from "./foil.js";
import { ThumbIndex } from "./thumb-index.js";
import { Wheel } from "./wheel.js";

const PROTOTYPES = { 1: Wheel, 2: Foil, 3: ThumbIndex };

// Mounts the prototype and returns the function that shows a URL state in it.
export function mountPrototype(app, n) {
  const cover = new PROTOTYPES[n]();
  cover.mount(app);
  return (state) => cover.show(state);
}
