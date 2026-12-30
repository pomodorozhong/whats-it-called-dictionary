// Options read from the URL once, when the page loads.
import { MAX_FIXTURES } from "../data/fixtures.js";

const params = new URLSearchParams(location.search);

// ?fixtures=<n> adds n placeholder entries (src/data/fixtures.js), up to MAX_FIXTURES (larger
// numbers are capped). 0, a missing value or anything that isn't a whole number adds none.
function count(value) {
  if (!/^\d+$/.test(value ?? "")) return 0;
  return Math.min(Number(value), MAX_FIXTURES);
}

export const fixtures = count(params.get("fixtures"));

// ?3d-prototype=<n> shows a 3D cover from src/prototypes-3d before the grid; null for any other value.
const PROTOTYPES = ["1", "2", "3"];
export const prototype3d = PROTOTYPES.includes(params.get("3d-prototype")) ? params.get("3d-prototype") : null;

// ?mockups=1 (or true) adds the mockup entries from src/data/mockups.js.
export const mockups = ["1", "true"].includes(params.get("mockups"));
