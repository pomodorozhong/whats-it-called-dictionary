// Options read from the URL once, when the page loads.
import { MAX_FIXTURES } from "../data/fixtures.js";

const params = new URLSearchParams(location.search);

// ?fixtures=<n> adds n placeholder entries from src/data/fixtures.js, up to MAX_FIXTURES (larger
// numbers are capped). 0, a missing value or anything that isn't a whole number adds none.
function count(value) {
  if (!/^\d+$/.test(value ?? "")) return 0;
  return Math.min(Number(value), MAX_FIXTURES);
}

export const fixtures = count(params.get("fixtures"));

// ?mockups=1 (or true) adds the mockup entries from src/data/mockups.js.
export const mockups = ["1", "true"].includes(params.get("mockups"));
