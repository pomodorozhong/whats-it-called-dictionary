// ?3d-prototype=3: a thick desk dictionary with letters cut into its edge. It opens at the letter you
// press. Pointing at a letter, or searching, parts the pages there, and a paper slip with the word slides
// out. The home view is a dictionary's columns, with the first and last word of each pair of pages at the top.
import { esc } from "../lib/html.js";
import { entries } from "../data/entries.js";
import { statusBadge } from "../components/mockup-sections.js";
import { Book } from "./book.js";
import { card, picture } from "./cover.js";
import { at, box, calm, ease, face, group, seg } from "./scene.js";

const TABS = ["0–9", "AB", "CD", "EF", "GH", "IJ", "KL", "MN", "OP", "QR", "ST", "UV", "W–Z"];
const tabOf = (letter) => {
  if (!/[a-z]/i.test(letter)) return 0;
  return Math.min(TABS.length - 1, 1 + Math.floor((letter.toUpperCase().charCodeAt(0) - 65) / 2));
};
const letterOf = (e) => (/^[a-z]/i.test(e.name) ? e.name[0].toUpperCase() : "0–9");
const THICK = 150, BOARD = 7, EDGE = 5, MARGIN = 14; // in design units; MARGIN is the pages before the first letter
const PAD = 40, GAP = 34, COLUMN = 250; // px: beside the text, between columns, and the narrowest column
const LINES = `<div class="lines"></div>`;
const MIDDLE = 6; // the tab it opens at when no letter was pressed
const PART = 7; // degrees the pages part when you point at a letter
const LEAVES = 5; // loose pages that turn after the cover, the last with the left page on its back
const WAVE = 1100; // ms: the letters pop out one by one when the page loads

export class ThumbIndex extends Book {
  id = "thumb-index";
  font = "family=Libre+Franklin:wght@500;900&family=Source+Serif+4:ital,opsz,wght@0,8..60,400;1,8..60,400";
  label = "3D dictionary with a thumb index. Arrow keys turn it, Enter opens it, and a letter key opens it at that letter.";
  prompt = "What does it look like?";
  placeholder = "the box that blocks the page";
  duration = 1100;
  shape = 4 / 3;
  rest = { rx: -15, ry: -38 };
  split = MIDDLE; // the first tab behind the opening
  hover = null; // the tab under the pointer
  slipFor = ""; // what the slip is for: a tab and a word
  out = 0; // how far the slip is out, 0 to 1
  part = 0; // how far the pages are parted, 0 to 1
  lift = TABS.map(() => 0); // how far each tab is raised, 0 to 1
  age = calm.matches ? WAVE : 0;

  build() {
    super.build();
    const over = (tab) => { if (tab !== this.hover) { this.hover = tab; this.wake(); } };
    this.scene.addEventListener("pointermove", (e) => {
      if (e.pointerType !== "mouse" || this.held) return;
      const under = document.elementsFromPoint(e.clientX, e.clientY);
      const hit = under.find((x) => x.matches(".hit"));
      // The raised tab and the slip stick out past the edge, and count as the letter they belong to.
      if (hit) over(Number(hit.dataset.tab)); else if (!under.some((x) => x === this.slip || x.matches(".cut.on"))) over(null);
    });
    this.scene.addEventListener("pointerleave", () => over(null));
    this.scene.addEventListener("keydown", (e) => {
      if (/^[a-z0-9]$/i.test(e.key) && !e.metaKey && !e.ctrlKey && !e.altKey) this.openAt(tabOf(e.key));
    });
  }
  sorted(list) { return [...list].sort((a, b) => a.name.localeCompare(b.name, "en", { numeric: true })); }
  tap(target) {
    const tab = target?.closest(".hit, .cut")?.dataset.tab ?? (target && this.hover);
    if (tab != null) this.openAt(Number(tab)); else super.tap();
  }
  openAt(tab) {
    if (this.goal) return;
    // A letter leads to its place in the whole dictionary, so it replaces a search.
    this.query = this.input.value = ""; this.found = []; this.match([]);
    this.letter = tab; super.tap();
  }
  turn(dx, dy) { this.hover = null; super.turn(dx, dy); }

  // How deep the tab's letter is, from the front of the pages. Half a tab less is where its pages start.
  depth(tab) { return (MARGIN + ((tab + 0.5) * (THICK - 2 * MARGIN)) / TABS.length) * this.u; }
  tabY(tab) { return this.pageH * (0.06 + (0.88 * tab) / (TABS.length - 1)); }

  // The book is two halves that meet where it will open.
  make() {
    const { u, pageW: w, pageH: h, model: m } = this;
    const bw = w + 2 * EDGE * u, bh = h + 2 * EDGE * u, b = BOARD * u;
    const front = (this.front = this.depth(this.split - 0.5)), back = THICK * u - front;
    this.lid = group(m); this.spine = [];
    for (const [g, side, d] of [[this.lid, 1, front], [m, -1, back]]) {
      const pages = box(g, w, h, d - 1, at(w / 2, h / 2, (side * d) / 2), "edges");
      pages.left.remove(); (side > 0 ? pages.back : pages.front).remove();
      const board = box(g, bw, bh, b, at(bw / 2 - EDGE * u, h / 2, side * (d + b / 2)), "buckram");
      if (side > 0) board.front.innerHTML = `<div class="front-cover" style="transform:scale(${u})"><b>What’s it called?</b><i>Aa</i><span>${entries.length} words for parts of an interface you can picture but can’t name</span></div>`;
      // 1px longer than its half, or the background shows through where the halves meet.
      this.spine.push(face(g, d + b + 1, bh, `${at(-EDGE * u, h / 2, (side * (d + b - 1)) / 2)} rotateY(-90deg)`, "buckram side-left"));
    }
    this.cuts = TABS.map((label, i) => {
      const cut = face(i < this.split ? this.lid : m, 32 * u, 25 * u, "", "cut", label);
      cut.dataset.tab = i; cut.style.fontSize = `${11 * u}px`;
      // What the pointer hits stays in place while the pages and tabs move, so a letter never slips away from it.
      face(m, 32 * u, 29.5 * u, `${at(w + 3 * u, this.tabY(i), front - this.depth(i))} rotateY(90deg)`, "hit").dataset.tab = i;
      return cut;
    });
    // The leaves lie in the order they turn, and behind each other once over.
    this.sheet(this.lid, 1, "paper", { back: true });
    this.leaves = Array.from({ length: LEAVES }, (_, i) => {
      const g = group(m), order = LEAVES - 1 - i;
      this.sheet(g, 0.6 + order * 1.2, "paper", { html: LINES });
      if (order) this.sheet(g, order * 1.2, "paper", { back: true, html: LINES }); else this.leftPage(g);
      return g;
    });
    this.right = this.sheet(m, 0, "paper");
    this.slip = face(m, 190 * u, 44 * u, "", "slip"); this.write();
  }
  // Moves the opening to another letter while the book is shut. The pages keep their copies.
  splitAt(tab) {
    if (tab === this.split) return;
    this.split = tab; this.part *= 0.6;
    const pages = [this.left, this.right].map((x) => x.firstChild);
    this.model.replaceChildren(); this.make();
    [this.left, this.right].forEach((x, i) => x.replaceChildren(...(pages[i] ? [pages[i]] : [])));
  }

  prepare() {
    if (this.goal && !this.p) {
      const at = this.letter; this.letter = null;
      // Pages that are already parted open from there.
      this.split = at ?? (this.part > 0.1 ? this.split : MIDDLE);
      this.model.replaceChildren(); this.make();
      if (at != null) this.turnTo(at);
    }
    super.prepare();
  }
  // Scrolls to the pages with the tab's first word, or the next one there is, and marks its letter.
  turnTo(tab) {
    const letters = [...this.pages.querySelectorAll("h2")];
    const h = letters.find((x) => Number(x.dataset.tab) >= tab) ?? letters.at(-1);
    if (!h) return;
    h.classList.add("here"); this.goTo(h.parentElement);
  }
  goTo(section) {
    this.flat.scrollTop = this.single ? section.offsetTop - 12 : Number(section.dataset.top);
    this.turned = this.flat.scrollTop;
  }
  // Called before the columns change. Returns how to go back to the same words: the letter that was
  // opened, or once the reader has scrolled away from it, the first word on screen.
  keepPlace() {
    const mark = this.pages.querySelector(".here"), from = this.flat.scrollTop;
    if (mark && from === this.turned) return () => this.goTo(mark.parentElement);
    if (!from) return null;
    const first = [...this.pages.querySelectorAll("section")].find((s) => s.offsetTop + s.offsetHeight > from);
    const past = first && from - first.offsetTop;
    return first && (() => { this.flat.scrollTop = first.offsetTop + past; });
  }

  match([first]) { this.hit = first; }
  // What the slip shows: the first word at the letter you point at, or else the search's answer.
  showing() {
    if (this.goal || this.p) return null;
    if (this.hover == null) return this.hit ? { tab: tabOf(this.hit.name[0]), word: this.hit.name, more: 0 } : null;
    const words = this.sorted(entries).filter((e) => tabOf(e.name[0]) === this.hover);
    return { tab: this.hover, word: words[0]?.name ?? "No words yet", more: Math.max(0, words.length - 1) };
  }
  write() {
    if (!this.note) return;
    const { word, more } = this.note, text = word + (more ? ` +${more}` : "");
    this.slip.innerHTML = `${esc(word)}${more ? ` <small>+${more}</small>` : ""}`;
    this.slip.style.fontSize = `${Math.min(17, 225 / text.length) * this.u}px`; // long words still fit
  }
  tick(dt) {
    const now = this.showing(), key = now ? `${now.tab} ${now.word}` : "";
    if (key !== this.slipFor && !this.held) {
      this.slipFor = key;
      if (now) { this.note = now; this.out = Math.min(this.out, 0.2); this.splitAt(now.tab); this.write(); }
    }
    let live = false;
    const toward = (from, to, ms) => {
      const next = calm.matches || Math.abs(to - from) < 0.003 ? to : from + (to - from) * (1 - Math.exp(-dt / ms));
      if (next !== to) live = true;
      return next;
    };
    this.out = toward(this.out, now ? 1 : 0, 80);
    this.part = toward(this.part, now ? 1 : 0, 110);
    this.age = Math.min(WAVE, this.age + dt);
    if (this.age < WAVE) live = true;
    this.lift = this.lift.map((from, i) => {
      const away = now ? Math.abs(i - now.tab) : 9; // the tabs beside it rise a little too
      return toward(from, [1, 0.35, 0.1][away] ?? 0, 70);
    });
    this.cuts.forEach((c, i) => c.classList.toggle("on", i === now?.tab));
    return live;
  }

  pose(p, w, h) {
    const { u, front } = this, open = ease(seg(p, 0, 0.6));
    this.place({
      flat: ease(seg(p, 0, 0.6)), hinged: open, zoom: ease(seg(p, 0.35, 1)),
      scale: Math.max(0.3, Math.min((h - this.top - Math.min(82, h * 0.15)) / 470, w / 470)), y: (h + this.top) / 2, z: front - (THICK * u) / 2,
    });
    const parted = PART * this.part;
    this.lid.style.transform = `rotateY(${-parted - (180 - parted) * open}deg)`;
    this.leaves.forEach((g, i) => {
      g.style.transform = `rotateY(${-180 * ease(seg(p, 0.03 + i * 0.035, 0.6 + i * 0.035))}deg)`;
      g.style.visibility = p ? "" : "hidden";
    });
    this.cuts.forEach((c, i) => {
      const wave = Math.sin(Math.PI * seg(this.age, 200 + i * 45, 500 + i * 45)), up = Math.max(this.lift[i], 0.6 * wave);
      c.style.transform = `${at(this.pageW + (2.5 + 9 * up) * u, this.tabY(i), front - this.depth(i))} rotateY(90deg) scale(${1 + 0.3 * up})`;
    });
    // The open pages cover the spine, but seen edge on it would still show as a thin line.
    for (const f of this.spine) f.style.visibility = open > 0.9 ? "hidden" : "";
    // The slip comes out behind its letter, so the letter stays readable.
    const tab = this.note?.tab ?? MIDDLE;
    this.slip.style.transform = at(this.pageW + (170 * this.out - 97) * u, this.tabY(tab), front - this.depth(tab) - 21 * u);
    this.slip.style.visibility = this.out > 0.01 ? "" : "hidden";
  }

  page(list, kinds) {
    let last = "";
    return `${kinds}<div class="dict">${list.map((e) => {
      const letter = letterOf(e), isNew = letter !== last && !this.query.trim(); last = letter;
      const text = `${picture(e)}<p><b>${esc(e.name)}</b> ${statusBadge(e, "align-middle")} ${esc(e.oneLiner)}${e.aliases?.length ? ` <em>Also: ${esc(e.aliases.slice(0, 2).join(", "))}.</em>` : ""}</p>`;
      return `<section data-word="${esc(e.name)}">${isNew ? `<h2 data-tab="${tabOf(letter)}">${letter}</h2>` : ""}${card(e, text)}</section>`;
    }).join("")}</div>`;
  }
  // Fills the columns in reading order: down each column, across both pages, then on to the next pair.
  arrange() {
    const dict = this.pages.querySelector(".dict");
    if (!dict || !this.pageW) return;
    dict.querySelectorAll(".guide").forEach((g) => g.remove());
    const n = Math.max(1, Math.floor((this.pageW - 2 * PAD + GAP) / (COLUMN + GAP)));
    const pad = this.single && n === 1 ? 16 : PAD, width = (this.pageW - 2 * pad - (n - 1) * GAP) / n;
    const columns = this.single ? n : 2 * n, screen = Math.max(this.flat.clientHeight, 480);
    const kinds = this.pages.querySelector(".kinds");
    kinds.style.paddingInline = `${pad}px`; kinds.style.maxWidth = `${this.pageW}px`;
    const blocks = [...dict.children];
    for (const b of blocks) b.style.width = `${width}px`;
    const heights = blocks.map((b) => Math.ceil(b.getBoundingClientRect().height));
    // The first pair of pages also holds the category filter.
    const before = kinds.offsetHeight, head = columns > 1 ? 56 : 0;
    let pair = 0, column = 0, y = 0, words = [];
    const start = () => (pair ? pair * screen - before : 0);
    const room = () => (columns === 1 ? Infinity : screen - head - 20 - (pair ? 0 : before));
    const guide = () => {
      if (!head || !words.length) return;
      const g = document.createElement("div");
      g.className = "guide"; g.style.cssText = `top:${start()}px;left:${pad}px;right:${pad}px`;
      g.innerHTML = `<b>${words[0]}</b><b>${words.at(-1)}</b>`;
      dict.append(g);
    };
    blocks.forEach((b, i) => {
      if (y && y + heights[i] > room()) { y = 0; column++; }
      if (column === columns) { guide(); words = []; pair++; column = 0; }
      const x = column < n ? pad + column * (width + GAP) : this.half + pad + (column - n) * (width + GAP);
      b.style.left = `${x}px`; b.style.top = `${start() + head + y}px`; b.dataset.top = pair * screen;
      words.push(esc(b.dataset.word)); y += heights[i];
    });
    guide();
    dict.style.height = columns === 1 ? `${y + 40}px` : `${(pair + 1) * screen - before}px`;
  }
}
