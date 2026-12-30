// Ranked search over names, aliases and one-liners, so a rough description finds a term
// ("the grid of little green squares"). At least half of the meaningful words must match.
import { entries } from "../data/entries.js";

const COMMON = new Set("a an the of or and to in on at it its is i my me that this what whats called thing when with for by you your behind little".split(" "));
const words = (s) => s.toLowerCase().replace(/['’]/g, "").split(/[^\p{L}\p{N}+]+/u).filter(Boolean);
const index = entries.map((entry) => ({
  entry, name: words(entry.name), aliases: words((entry.aliases ?? []).join(" ")), line: words(entry.oneLiner),
}));
// A longer word also matches without its last letter, so "squares" finds "square".
const has = (list, w) => list.some((x) => x.startsWith(w) || (w.length > 4 && x.startsWith(w.slice(0, -1))));

export function find(query) {
  const all = words(query);
  const telling = all.filter((w) => !COMMON.has(w));
  const wanted = telling.length ? telling : all;
  if (!wanted.length) return [];
  return index
    .map((e) => {
      const scores = wanted.map((w) => (has(e.name, w) ? 6 : has(e.aliases, w) ? 3 : has(e.line, w) ? 2 : 0));
      return { entry: e.entry, hits: scores.filter(Boolean).length, score: scores.reduce((a, b) => a + b, 0) };
    })
    .filter((r) => r.hits && r.hits * 2 >= wanted.length)
    .sort((a, b) => b.hits - a.hits || b.score - a.score)
    .map((r) => r.entry);
}
