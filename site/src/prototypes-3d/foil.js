// ?3d-prototype=2: a cloth hardback stamped in gold. The foil catches the light as the book turns, the
// title on the cover becomes the search's answer, and the cover and two leaves turn to the home view.
import { esc } from "../lib/html.js";
import { drawing } from "../components/drawings.js";
import { statusBadge } from "../components/mockup-sections.js";
import { Book } from "./book.js";
import { card, picture } from "./cover.js";
import { at, box, ease, group, mix, seg } from "./scene.js";

const TITLE = "What’s<br>it called?";
const STAMPS = ["omnibar", "modal", "calendar-heatmap", "safe-triangle", "concentricity", "timeline"].map((slug) => drawing({ slug, name: "" }));
const THICK = 46, BOARD = 7, EDGE = 5; // pages, one cover board, and how far the boards stick out
const PAD = 48; // the space beside the cards on each side of a page
// Bodoni's hyphen is too thin to see, which would turn "60-30-10 rule" into "60 30 10 rule".
const named = (e) => esc(e.name).replaceAll("-", `<span class="hyphen">-</span>`);
const BLANK = `<div class="ghost">${"<i></i>".repeat(9)}</div>`;

export class Foil extends Book {
  id = "foil";
  font = "family=Bodoni+Moda:ital,opsz,wght@0,6..96,500;0,6..96,700;1,6..96,500&family=Instrument+Sans:wght@400;600";
  prompt = "Search the dictionary";
  duration = 1150;
  rest = { rx: -10, ry: 30 };

  make() {
    const { u, pageW: w, pageH: h, model: m } = this;
    const bw = w + 2 * EDGE * u, bh = h + 2 * EDGE * u, d = THICK * u, b = BOARD * u;
    box(m, bw, bh, b, at(bw / 2 - EDGE * u, h / 2, -d - b / 2), "cloth");
    const block = box(m, w, h, d, at(w / 2, h / 2, -d / 2 - 0.5), "edges");
    // The right page covers the front. The left side is behind the spine, and would show along the fold
    // when the camera sees it edge on.
    block.front.remove(); block.left.remove();
    // The leaves lie in front of the right page in the order they turn, and behind each other once over.
    this.leaves = [1, 0].map((order) => {
      const g = group(m);
      this.sheet(g, 0.6 + order * 1.2, "paper", { html: order ? `<div class="half-title">What’s it called?</div>` : BLANK });
      if (order) this.sheet(g, order * 1.2, "paper", { back: true, html: BLANK });
      else this.leftPage(g);
      return g;
    });
    this.right = this.sheet(m, 0, "paper");
    this.spine = group(m);
    const spine = box(this.spine, b, bh, d + 2 * b, "", "cloth");
    spine.left.innerHTML = `<div class="art" style="width:${THICK + 2 * BOARD}px;height:430px;transform:scale(${u})"><b class="gold">What’s it called?</b></div>`;
    this.lid = group(m);
    const lid = box(this.lid, bw, bh, b, at(bw / 2, 0, b / 2), "cloth");
    lid.back.classList.add("endpaper");
    lid.front.innerHTML = `<div class="art stamped" style="transform:scale(${u})"><div>${STAMPS.slice(0, 3).join("")}</div><b class="gold"></b><div>${STAMPS.slice(3).join("")}</div></div>`;
    this.title = lid.front.querySelector("b");
    this.match(this.found);
  }
  match([first]) {
    this.title.innerHTML = first ? named(first) : TITLE;
    this.title.classList.toggle("answer", Boolean(first));
  }

  pose(p, w, h) {
    const { u, pageH } = this, open = ease(seg(p, 0, 0.56));
    this.place({
      flat: ease(seg(p, 0, 0.7)), hinged: open, zoom: ease(seg(p, 0.3, 1)),
      scale: Math.max(0.3, Math.min((h - 84 - Math.min(66, h * 0.1)) / 500, w / 400)), y: (h - 84) / 2, z: (-THICK * u) / 2,
    });
    // The hinge drops from above the leaves to below them, so the open cover lies under the left page.
    const drop = 4;
    this.lid.style.transform = `${at(-EDGE * u, pageH / 2, mix(drop, -drop, open))} rotateY(${-180 * open}deg)`;
    this.spine.style.transform = at((-EDGE - BOARD / 2) * u, pageH / 2, (-THICK * u) / 2 - (BOARD + 1) * u * open);
    // The open cover and pages hide the spine, but Safari can draw it over them when it is seen edge on.
    this.spine.style.visibility = open > 0.9 ? "hidden" : "";
    this.leaves.forEach((g, i) => { g.style.transform = `rotateY(${-180 * ease(seg(p, 0.07 + i * 0.1, 0.64 + i * 0.1))}deg)`; });
    this.model.style.setProperty("--shine", `${(this.ry + this.hx * 22 - this.rx - this.hy * 14) * 1.6}px`);
  }

  page(list, kinds) {
    return `<div class="spread"><header><h1>What’s it called?</h1>${kinds}</header>
      <p class="intro">Niche UI terms, for when you know what something looks like but not its name.</p>
      ${list.map((e) => card(e, `${picture(e)}<b>${named(e)} ${statusBadge(e, "align-middle")}</b><span>${esc(e.oneLiner)}</span>`)).join("")}</div>`;
  }
  // Rows run across both pages, with the same number of cards on each and none on the fold.
  arrange() {
    const spread = this.pages.querySelector(".spread");
    if (!spread || !this.pageW) return;
    const pad = this.single ? 20 : PAD, n = Math.max(this.single ? 2 : 1, Math.floor((this.pageW - 2 * pad + 26) / 190));
    const cols = `repeat(${n}, minmax(0, 1fr))`, across = this.single ? n : 2 * n;
    spread.style.gridTemplateColumns = this.single ? cols : `${cols} ${2 * pad - 2 * 26}px ${cols}`;
    spread.style.paddingInline = `${pad}px`;
    spread.querySelector("header").style.gridColumn = `1 / span ${n}`;
    spread.querySelector(".intro").style.gridColumn = this.single ? "1 / -1" : `${n + 2} / span ${n}`;
    spread.querySelectorAll(".card3").forEach((c, i) => {
      const col = i % across;
      c.style.gridColumn = String(col + 1 + (!this.single && col >= n ? 1 : 0));
      c.style.gridRow = String(Math.floor(i / across) + (this.single ? 3 : 2));
    });
  }
}
