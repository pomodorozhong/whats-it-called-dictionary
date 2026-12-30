// ?3d-prototype=1: a rotary card file (#43). Up and down flip the cards, search spins the wheel to the
// answer, and opening it deals the cards into the grid.
import { entries } from "../data/entries.js";
import { esc } from "../lib/html.js";
import { statusBadge } from "../components/mockup-sections.js";
import { Cover, card, picture } from "./cover.js";
import { at, box, calm, clamp, ease, face, group, mix, seg } from "./scene.js";

const MIN_CARDS = 18; // with fewer entries, they repeat around the wheel so it still looks full
const slots = Array.from({ length: Math.max(MIN_CARDS, entries.length) }, (_, i) => i % entries.length);
const N = slots.length;
const W = 300, H = 184, REACH = 128; // card size, and the axle's distance to a card's centre
const around = (d) => { const q = ((d % N) + N) % N; return q > N / 2 ? q - N : q; };
const tab = (e, i, side = "left") => `<span class="tab c${i % 4}" style="${side}:${8 + (i % 5) * 16}%">${esc(e.name[0])}</span>`;

export class Wheel extends Cover {
  id = "wheel";
  font = "family=Courier+Prime:wght@400;700";
  label = "3D card wheel. Up and down arrows flip the cards, Enter deals them into a grid.";
  prompt = "Look up";
  placeholder = "menu that doesn’t close";
  openLabel = "Show cards";
  closeLabel = "Back to wheel";
  duration = 1200;
  rest = { rx: -13, ry: 22 };
  limit = { rx: 13, ry: 60 };
  showList = false;
  fadePages = false;
  maxResults = 99;

  cur = 0; // the card at the front; fractions are cards on their way over
  aim = 0; // the card it is easing toward, or null while it spins freely
  spin = 0;
  from = null; // the card a scroll started at, until it settles

  build() {
    const m = this.model;
    this.cards = slots.map((n, i) => {
      const e = entries[n], g = group(m);
      face(g, W, H, at(0, -REACH, 0.4), "wcard", `${tab(e, i)}<b>${esc(e.name)}</b><p>${esc(e.oneLiner)}</p><i>${picture(e)}</i>`);
      face(g, W, H, `${at(0, -REACH, -0.4)} rotateY(180deg)`, "wcard rear", tab(e, i, "right"));
      return g;
    });
    for (const s of [-1, 1]) {
      for (const out of [0, 5]) face(m, 150, 150, `${at(s * (163 + out))} rotateY(90deg)`, "disc");
      box(m, 26, 34, 34, at(s * 184), "metal");
      box(m, 10, 236, 22, at(s * 175, 112), "metal");
    }
    box(m, 330, 18, 18, "", "metal");
    box(m, 380, 14, 250, at(0, 236), "metal");
    this.scene.addEventListener("wheel", (e) => {
      e.preventDefault();
      this.from ??= Math.round(this.cur);
      this.aim = null; this.spin = 0; this.cur += clamp(e.deltaY, -60, 60) / 160;
      clearTimeout(this.settle);
      this.settle = setTimeout(() => {
        // Even one notch flips a card.
        const moved = this.cur - this.from;
        this.aim = Math.abs(moved) < 1 ? this.from + Math.sign(moved) : Math.round(this.cur);
        this.from = null; this.wake();
      }, 140);
      this.wake();
    }, { passive: false });
  }
  // Any other way to flip the cards takes over from the scroll wheel.
  unscroll() { clearTimeout(this.settle); this.from = null; }
  stop() { super.stop(); this.unscroll(); this.spin = 0; }
  turn(dx, dy) { this.vx = dx * 0.3; this.vy = 0; this.lean(); this.aim = null; this.spin = dy / 70; this.cur += this.spin; }
  nudge(x, y) { this.ry += x * 12; this.bound(); this.unscroll(); if (y) this.aim = Math.round(this.aim ?? this.cur) + y; }
  match([first]) {
    if (!first) return;
    const near = slots.map((n, i) => (entries[n] === first ? around(i - this.cur) : Infinity)).reduce((a, b) => (Math.abs(b) < Math.abs(a) ? b : a));
    this.unscroll(); this.aim = Math.round(this.cur + near);
  }
  tick(dt) {
    if (this.held || this.from != null) return false; // the pointer or the scroll wheel moves it
    if (this.aim === null) {
      if (Math.abs(this.spin) > 0.02 && !calm.matches) { this.cur += this.spin; this.spin *= Math.exp(-dt / 200); return true; }
      this.aim = Math.round(this.cur);
    }
    const d = this.aim - this.cur;
    if (Math.abs(d) < 0.002 || calm.matches) { this.cur = this.aim; return false; }
    this.cur += d * (1 - Math.exp(-dt / 130));
    return true;
  }
  prepare() { this.places = null; }
  resized() { this.places = null; }

  pose(p, w, h) {
    const gap = Math.min(80, h * 0.12); // smaller on short screens
    const k = Math.max(0.3, Math.min((h - 90 - gap) / 560, w / 460)), y = (h + 70 + gap) / 2 - 10 * k;
    this.model.style.transform = `${at(w / 2, y + ease(seg(p, 0.3, 0.85)) * h)} scale3d(${k},${k},${k}) ${this.angle(seg(p, 0, 0.3) * 0.6)}`;
    const front = this.cur + ease(seg(p, 0, 0.5)) * 6;
    // Cards behind the front one lean back around the wheel; the ones before it have flipped forward.
    this.cards.forEach((g, i) => {
      const q = around(i - front);
      const turn = q >= 0 ? 7 + (q / (N / 2)) * 173 : q > -1 ? mix(-72, 7, ease(q + 1)) : -72 - ((-q - 1) / (N / 2 - 1)) * 108;
      g.style.transform = `rotateX(${turn}deg)`;
    });
    this.deal(p, w / 2, y - REACH * k, W * k);
  }
  // Each flat card starts at the wheel's front card and travels to its own place in the grid.
  deal(p, x, y, width) {
    const cards = [...this.pages.querySelectorAll(".card3")];
    this.pages.style.setProperty("--kinds", seg(p, 0.7, 1));
    if (!this.busy) { for (const c of cards) c.style.transform = c.style.opacity = ""; return; }
    if (this.places?.length !== cards.length) {
      for (const c of cards) c.style.transform = "";
      const r = this.root.getBoundingClientRect();
      this.places = cards.map((c) => { const b = c.getBoundingClientRect(); return { x: b.left - r.left + b.width / 2, y: b.top - r.top + b.height / 2, w: b.width }; });
    }
    cards.forEach((c, i) => {
      const to = this.places[i], start = 0.22 + Math.min(i, 17) * 0.018, q = ease(seg(p, start, start + 0.45));
      c.style.opacity = q ? 1 : 0;
      c.style.transform = `translate(${(x - to.x) * (1 - q)}px,${(y - to.y) * (1 - q)}px) scale(${mix(width / to.w, 1, q)}) rotate(${(1 - q) * (i % 2 ? 9 : -9)}deg)`;
    });
  }
  page(list, kinds) {
    return `${kinds}<div class="cards3">${list.map((e) => { const i = entries.indexOf(e); return card(e, `${tab(e, i)}<b>${esc(e.name)}${statusBadge(e, "ml-1.5 align-middle")}</b><span>${esc(e.oneLiner)}</span><i>${picture(e)}</i>`); }).join("")}</div>`;
  }
}
