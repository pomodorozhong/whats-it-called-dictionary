// A cover that is a book, and that opens into the flat pages without a visible change.
//
// How: the book is built at its final size, where one page is half of the screen wide, and shown scaled
// down. Its open pages hold copies of the real flat pages. The camera ends at scale 1 with those pages at
// z = 0, exactly where the flat ones are, so swapping the two changes nothing on screen.
//
// In the model, x = 0 is the hinge, y = 0 the top of the pages, and z = 0 the surface of the open pages.
// u is one unit of the book's design, which is 300 units wide per page. On a narrow screen only the right
// page fits, so it alone becomes the flat page.
import { Cover } from "./cover.js";
import { at, el, mix } from "./scene.js";

const NARROW = 900;
// Chrome can draw a scaled page's edge too light, which shows as a line along the fold. So the left page
// runs on this many px past the hinge, under the right page: in one plane, the later element is on top.
const UNDER = 4;

export class Book extends Cover {
  shape = 1.4; // a page's height for its width

  measure() {
    const w = this.flat.clientWidth;
    this.single = w < NARROW;
    this.half = this.single ? 0 : Math.floor(w / 2);
    this.pageW = w - this.half;
    this.u = this.pageW / 300;
    this.pageH = this.pageW * this.shape;
    this.top = this.flat.offsetTop;
    this.root.classList.toggle("is-single", this.single);
    this.pages.style.setProperty("--half", `${this.half}px`);
  }
  build() {
    // A scrollbar that takes up room would push the pages aside when it appears after the last 3D frame.
    this.flat.style.scrollbarWidth = "none";
    this.measure(); this.make();
  }
  resized() {
    const back = this.keepPlace?.();
    this.measure(); this.arrange?.(); back?.();
    this.model.replaceChildren(); this.make(); this.prepare();
  }

  // One side of a leaf, from the hinge out. back faces the other way, so it shows once the leaf is over.
  sheet(parent, z, cls, { back = false, html = "" } = {}) {
    const f = el("div", `face sheet ${cls}`, html);
    f.style.cssText = `left:0;top:0;width:${this.pageW}px;height:${this.pageH}px;transform:${at(0, 0, z)}${back ? " rotateY(180deg)" : ""}`;
    parent.append(f);
    return f;
  }
  leftPage(parent, z = 0, html = "") {
    this.left = this.sheet(parent, z, "paper", { back: true, html });
    this.left.style.left = `${-UNDER}px`; this.left.style.width = `${this.pageW + UNDER}px`;
  }
  // Subclasses make this.left (with leftPage) and then this.right (a sheet) in make(), in that order.
  // They become the flat pages.
  prepare() {
    this.copy(this.right, -this.half);
    if (!this.single) this.copy(this.left, this.pageW - this.half);
  }
  copy(sheet, x) {
    const c = this.pages.cloneNode(true);
    const from = this.flat.scrollTop;
    c.inert = true; c.setAttribute("aria-hidden", "true");
    c.style.cssText += `;position:absolute;left:${x}px;top:${-from}px;width:${this.flat.clientWidth}px;max-width:none;min-height:${from + Math.max(this.pageH, this.flat.clientHeight)}px`;
    sheet.replaceChildren(c);
  }

  // Places the model: turned by flat (0 to 1), hinge centred by hinged, camera moved in by zoom.
  // scale is the design scale at rest, y the book's middle at rest, z the middle of its thickness.
  place({ flat, hinged, zoom, scale, y, z = 0 }) {
    const w = this.flat.clientWidth, start = scale / this.u;
    const s = start ** (1 - zoom); // even steps to the eye, ending at exactly 1
    const px = this.single ? this.pageW / 2 : mix(this.pageW / 2, 0, hinged);
    const x = this.single ? w / 2 : mix(w / 2, this.half, zoom);
    this.model.style.transform = `${at(x, mix(y, this.top, zoom))} scale3d(${s},${s},${s}) ${this.angle(flat)} ${at(-px, mix(-this.pageH / 2, 0, zoom), -mix(z, 0, zoom))}`;
    // A page can be shorter than the screen, such as on a phone; it grows to the bottom edge at the end.
    const tall = mix(this.pageH, Math.max(this.pageH, this.flat.clientHeight), zoom);
    for (const f of [this.right, this.left]) f.style.height = `${tall}px`;
  }
}
