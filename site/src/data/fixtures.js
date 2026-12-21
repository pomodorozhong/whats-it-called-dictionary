// Placeholder entries for checking how a layout copes with more terms and with thin entries.
// ?fixtures=<n> adds n of them, up to MAX_FIXTURES. "full" ones fill every field; the others
// leave the optional ones out.

const LOREM = "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.";
const LOREM_2 = "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.";

export const MAX_FIXTURES = 100;

// The first four are hand-picked; the rest are made up from word pairs, alternating full and thin,
// and spread over the real categories plus a few made-up ones.
const NAMED = [
  ["Lorem ipsum", "Navigation", true],
  ["Dolor sit", "Feedback", false],
  ["Amet consectetur", "Overlays", true],
  ["Adipiscing elit", "Input & search", false],
];
const FIRST = ["Sed", "Tempor", "Magna", "Aliqua", "Veniam", "Nostrud", "Ullamco", "Laboris", "Commodo", "Fugiat"];
const SECOND = ["incididunt", "labore", "dolore", "minim", "exercitation", "aliquip", "consequat", "irure", "velit", "pariatur"];
const CATEGORIES = ["Navigation", "Feedback", "Overlays", "Input & search", "Layout", "Data display"];

const slugify = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-");

function fixture(i) {
  if (i < NAMED.length) {
    const [name, category, full] = NAMED[i];
    return lorem(slugify(name), name, category, full);
  }
  const k = i - NAMED.length;
  const name = `${FIRST[k % FIRST.length]} ${SECOND[Math.floor(k / FIRST.length) % SECOND.length]}`;
  return lorem(slugify(name), name, CATEGORIES[k % CATEGORIES.length], k % 2 === 0);
}

// The first n placeholder entries (0 to MAX_FIXTURES).
export function makeFixtures(n) {
  return Array.from({ length: Math.min(Math.max(n, 0), MAX_FIXTURES) }, (_, i) => fixture(i));
}

function lorem(slug, name, category, full) {
  const base = {
    slug, name, category,
    aliases: ["lorem", "ipsum dolor"],
    oneLiner: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    explanation: [LOREM],
    visual: { kind: "placeholder", caption: "Sed do eiusmod tempor incididunt." },
    brief: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.",
    related: [{ name: "Omnibar", slug: "omnibar" }, { name: "Scrim", slug: "scrim" }],
  };
  if (!full) return base;
  return {
    ...base,
    platforms: ["Web", "iOS"],
    aliases: ["lorem", "ipsum dolor", "sit amet", "consectetur"],
    explanation: [LOREM, LOREM_2],
    whenToUse: "lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    usedIn: "Lorem, ipsum, dolor",
    builtOn: "Sit amet pattern",
    confused: [
      { name: "Ipsum", diff: "Lorem ipsum dolor sit amet." },
      { name: "Dolor", diff: "Consectetur adipiscing elit." },
    ],
    keyboard: [["Esc", "Lorem ipsum"], ["Enter", "Dolor sit amet"]],
    a11y: LOREM_2,
    timeline: [["2001", "Lorem ipsum dolor"], ["2012", "Sit amet consectetur"]],
    anecdoteShort: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.",
    anecdoteLong: `${LOREM} ${LOREM_2}`,
    references: [
      { calls: "lorem", title: "Lorem ipsum reference", url: "https://example.com" },
      { calls: "ipsum", title: "Dolor sit reference", url: "https://example.com" },
    ],
  };
}
