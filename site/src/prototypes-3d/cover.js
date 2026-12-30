// The base of every 3D prototype: a model you can turn, a clock that opens it into flat pages, and a
// search box that works before, during and after the opening. The URL decides what shows:
// nothing extra is the closed model, &view=grid the flat pages, and &entry=<slug> the entry modal over them.
//
// A prototype extends Cover and sets the fields below. It must define build() (make the model),
// pose(p, w, h) (place it; p runs from 0, closed, to 1, flat) and page(list, kinds) (the flat pages' HTML).
import { bySlug, categories, entries } from "../data/entries.js";
import { modal, hydrateModal } from "../layouts/modal-card.js";
import { hasDrawing, drawing } from "../components/drawings.js";
import { thumb } from "../components/visual.js";
import { esc } from "../lib/html.js";
import { go, href } from "../lib/router.js";
import { calm, clamp, el } from "./scene.js";
import { find } from "./find.js";

export const picture = (entry) => (hasDrawing(entry.slug) ? drawing(entry) : thumb(entry));
// A card on the flat pages, which opens its entry.
export const card = (entry, inner, attrs = "") =>
  `<a data-nav data-card="${entry.slug}" href="${href({ entry: entry.slug, view: "grid" })}" class="card3" ${attrs}>${inner}</a>`;

export class Cover {
  id = "";
  font = ""; // the family part of a Google Fonts URL
  label = "3D book. Arrow keys turn it, Enter opens it.";
  prompt = "Search terms";
  placeholder = "Describe it or type a name";
  openLabel = "Open the book";
  closeLabel = "Close the book";
  duration = 1000;
  rest = { rx: -12, ry: 28 };
  limit = { rx: 60, ry: 400 };
  maxResults = 5;
  showList = true; // false when the model itself shows the result
  fadePages = true; // false when the prototype brings its own flat pages in

  p = 0;
  goal = 0;
  query = "";
  category = "";
  found = [];
  picked = -1;
  // Turning speed, the pointer's lean, and what the lean is easing toward.
  vx = 0; vy = 0; hx = 0; hy = 0; tx = 0; ty = 0;

  mount(app) {
    document.head.append(Object.assign(document.createElement("link"), { rel: "stylesheet", href: `https://fonts.googleapis.com/css2?${this.font}&display=swap` }));
    const root = this.root = el("section", `proto proto-${this.id}`, `
      <div class="scene3" tabindex="0" role="button" aria-label="${esc(this.label)}"><div class="g3"></div></div>
      <div class="flat" tabindex="-1" role="region" aria-label="Terms"><div class="pages"></div></div>
      <form class="find3" autocomplete="off">
        <label for="find3">${esc(this.prompt)}</label>
        <input id="find3" type="search" role="combobox" aria-expanded="false" aria-controls="found3" aria-autocomplete="list" placeholder="${esc(this.placeholder)}">
        <button type="button" data-toggle></button>
        <ul id="found3" role="listbox" aria-label="Matching terms" hidden></ul>
        <p aria-live="polite"></p>
      </form>
      <div data-modal></div>`);
    const $ = (s) => root.querySelector(s);
    this.scene = $(".scene3"); this.model = this.scene.firstElementChild;
    this.flat = $(".flat"); this.pages = $(".pages");
    this.form = $("form"); this.input = $("input"); this.toggle = $("[data-toggle]");
    this.list = $("ul"); this.status = $("form > p"); this.modalHost = $("[data-modal]");
    app.replaceChildren(root);
    root.cover = this; // for the console and tests
    this.rx = this.rest.rx; this.ry = this.rest.ry;
    this.build(); this.fill(); this.bindTurn(); this.bindSearch(); this.bindRest();
    new ResizeObserver(() => { this.resized(); this.wake(); }).observe(root);
    // The fonts can arrive after the first layout, at any time, and change the size of the text.
    document.fonts.addEventListener("loadingdone", () => { this.resized(); this.wake(); });
  }

  // Follow the URL. The first call, and any that opens an entry, skips the animation.
  show(state) {
    const open = state.view === "grid" || Boolean(state.entry);
    if (!this.started) { this.started = true; if (open) this.open(true); }
    else if (open && !this.goal) this.open(Boolean(state.entry));
    else if (!open && this.goal) this.close();
    this.showEntry(state.entry);
    this.sync(); this.wake();
  }

  showEntry(slug) {
    const last = this.entry; this.entry = slug;
    this.modalHost.innerHTML = slug ? modal(bySlug[slug]) : "";
    if (slug) hydrateModal(this.modalHost.firstElementChild, () => go({ entry: null, view: "grid" }));
    else if (last) this.pages.querySelector(`[data-card="${last}"]`)?.focus();
  }

  // --- Flat pages
  shown() {
    const list = this.query.trim() && this.goal ? find(this.query) : this.sorted(entries);
    return list.filter((e) => !this.category || e.category === this.category);
  }
  sorted(list) { return list; }
  fill() {
    const list = this.shown();
    const kinds = `<div class="kinds" role="group" aria-label="Category">${["", ...categories].map((c) => `<button type="button" data-cat="${esc(c)}" aria-pressed="${c === this.category}">${c ? esc(c) : "All"}</button>`).join("")}</div>`;
    this.pages.innerHTML = this.page(list, kinds) + (list.length ? "" : `<p class="none">No terms match. Try fewer words.</p>`);
    this.arrange?.();
  }
  resized() { this.arrange?.(); }

  bindRest() {
    this.toggle.addEventListener("click", () => (this.busy ? this.finish() : go({ view: this.goal ? null : "grid", entry: null })));
    this.pages.addEventListener("click", (e) => {
      const b = e.target.closest("[data-cat]");
      if (!b) return;
      this.category = b.dataset.cat; this.fill();
      this.pages.querySelector(`[data-cat="${CSS.escape(this.category)}"]`).focus();
    });
    // Any input while it opens or closes skips to the end, and still does its own job.
    const skip = (e) => { if (this.busy && !this.toggle.contains(e.target) && !["Shift", "Meta", "Control", "Alt", "Tab"].includes(e.key)) this.finish(); };
    addEventListener("pointerdown", skip, true); addEventListener("keydown", skip, true); addEventListener("wheel", skip, { capture: true, passive: true });
  }

  // --- Turning
  bindTurn() {
    const s = this.scene;
    let down = null;
    s.addEventListener("pointerdown", (e) => {
      if (this.busy || this.goal || e.button) return;
      // What was pressed is settled now: the model can be rebuilt before the button comes up.
      down = { x: e.clientX, y: e.clientY, target: e.target, on: this.model.contains(e.target), moved: 0, at: 0 };
      this.held = true; this.stop(); s.setPointerCapture(e.pointerId);
    });
    s.addEventListener("pointermove", (e) => {
      if (down) {
        const dx = e.clientX - down.x, dy = e.clientY - down.y;
        down.x = e.clientX; down.y = e.clientY; down.moved += Math.abs(dx) + Math.abs(dy); down.at = e.timeStamp;
        if (down.moved > 6) this.turn(dx, dy);
      } else if (e.pointerType === "mouse") {
        const r = s.getBoundingClientRect();
        this.tx = ((e.clientX - r.left) / r.width - 0.5) * 2; this.ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
      }
      this.wake();
    });
    const up = (e) => {
      if (!down) return;
      const { moved, target, on, at } = down; down = null; this.held = false;
      if (e.type === "pointerup" && moved <= 6) { if (on) this.tap(target); }
      else if (calm.matches || e.timeStamp - at > 50) this.stop(); // held still before letting go
      this.wake();
    };
    s.addEventListener("pointerup", up); s.addEventListener("pointercancel", up);
    s.addEventListener("pointerleave", () => { this.tx = this.ty = 0; this.wake(); });
    s.addEventListener("keydown", (e) => {
      const arrow = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key];
      if (arrow) { e.preventDefault(); this.nudge(...arrow); this.wake(); }
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); if (!this.goal) this.tap(null); }
    });
  }
  stop() { this.vx = this.vy = 0; }
  turn(dx, dy) { this.vx = dx * 0.4; this.vy = -dy * 0.3; this.lean(); }
  nudge(x, y) { this.ry += x * 12; this.rx -= y * 10; this.bound(); }
  lean() { this.ry += this.vx; this.rx += this.vy; this.bound(); }
  bound() { this.rx = clamp(this.rx, -this.limit.rx, this.limit.rx); this.ry = clamp(this.ry, -this.limit.ry, this.limit.ry); }
  tap() { go({ view: "grid" }); }

  // --- The clock
  get busy() { return this.p !== this.goal; }
  open(now) {
    this.goal = 1; this.hideList(); this.fill(); this.flat.scrollTop = 0;
    // A book that was turned round opens from its nearest front view, not by spinning back.
    this.ry -= Math.round(this.ry / 360) * 360; this.vx = this.vy = 0;
    this.prepare?.();
    if (now || calm.matches) this.p = 1;
  }
  close() {
    this.rx = this.rest.rx; this.ry = this.rest.ry; this.vx = this.vy = 0;
    this.goal = 0; this.prepare?.();
    if (calm.matches) { this.p = 0; this.closed(); }
  }
  // Back on the cover: start the next visit with every term.
  closed() { this.query = this.input.value = ""; this.category = ""; this.found = []; this.match([]); this.fill(); this.flat.scrollTop = 0; }
  finish() { this.p = this.goal; if (!this.p) this.closed(); this.sync(); this.wake(); }
  sync() {
    this.toggle.textContent = this.goal ? this.closeLabel : this.openLabel;
    this.root.classList.toggle("is-open", Boolean(this.goal));
  }
  // The model's turn, eased to face-on as e goes to 1, plus a small lean toward the pointer.
  angle(e) { return `rotateX(${(this.rx - this.hy * 4) * (1 - e)}deg) rotateY(${(this.ry + this.hx * 7) * (1 - e)}deg)`; }

  // One frame loop, which sleeps when nothing moves.
  wake() {
    if (this.looping) return;
    this.looping = true; this.last = performance.now();
    const frame = (now) => {
      const dt = clamp(now - this.last, 1, 40); this.last = now;
      if (this.step(dt)) requestAnimationFrame(frame); else this.looping = false;
    };
    requestAnimationFrame(frame);
  }
  step(dt) {
    let live = false;
    if (this.busy) {
      const d = dt / this.duration;
      this.p = this.goal ? Math.min(1, this.p + d) : Math.max(0, this.p - d * 1.3);
      if (!this.busy) this.finish();
      live = true;
    }
    const k = 1 - Math.exp(-dt / 90);
    this.hx += (this.tx - this.hx) * k; this.hy += (this.ty - this.hy) * k;
    if (Math.abs(this.tx - this.hx) + Math.abs(this.ty - this.hy) > 0.004) live = true;
    if (!this.held && !this.p && Math.abs(this.vx) + Math.abs(this.vy) > 0.03) {
      const f = Math.exp(-dt / 110); this.vx *= f; this.vy *= f; this.lean(); live = true;
    }
    if (this.tick?.(dt)) live = true;
    this.draw();
    return live;
  }
  draw() {
    const isFlat = this.p === 1;
    this.pose(this.p, this.root.clientWidth, this.root.clientHeight);
    // Hiding the part with keyboard focus would lose it, so it moves to the part that now shows.
    const lost = (isFlat ? this.scene : this.flat).contains(document.activeElement);
    this.scene.style.visibility = isFlat ? "hidden" : "";
    this.flat.style.visibility = isFlat || (!this.fadePages && this.p) ? "" : "hidden";
    this.flat.inert = !isFlat;
    if (lost) (isFlat ? this.flat : this.scene).focus({ preventScroll: true });
  }

  // --- Search
  bindSearch() {
    const { input } = this;
    input.addEventListener("input", () => {
      this.query = input.value; this.picked = -1;
      if (this.goal) { this.fill(); this.flat.scrollTop = 0; } else this.suggest();
    });
    input.addEventListener("focus", () => { if (!this.goal && this.query) this.suggest(); });
    input.addEventListener("keydown", (e) => {
      const n = this.found.length, step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
      if (step && n && !this.goal) { e.preventDefault(); this.pick((this.picked < 0 && step < 0 ? n : this.picked) + step); }
      if (e.key === "Escape" && input.value) { e.preventDefault(); input.value = ""; input.dispatchEvent(new Event("input")); }
    });
    input.addEventListener("blur", () => this.hideList());
    this.form.addEventListener("submit", (e) => {
      e.preventDefault();
      const hit = this.query.trim() && (this.goal ? this.shown()[0] : this.found[Math.max(0, this.picked)]);
      if (hit) this.choose(hit.slug);
    });
    this.list.addEventListener("pointerdown", (e) => e.preventDefault()); // keep focus in the input
    this.list.addEventListener("click", (e) => { const o = e.target.closest("[data-pick]"); if (o) this.choose(o.dataset.pick); });
  }
  suggest() {
    const all = find(this.query);
    this.found = all.slice(0, this.maxResults); this.picked = -1;
    this.list.innerHTML = this.found.map((e, i) => `<li role="option" id="found3-${i}" data-pick="${e.slug}" aria-selected="false"><b>${esc(e.name)}</b><small>${esc(e.oneLiner)}</small></li>`).join("");
    const on = this.showList && this.found.length > 0;
    this.list.hidden = !on; this.input.setAttribute("aria-expanded", String(on)); this.input.removeAttribute("aria-activedescendant");
    this.status.textContent = !this.query.trim() ? "" : !all.length ? "No terms match. Try fewer words." : on ? ""
      : `${all.length} ${all.length === 1 ? "card matches" : "cards match"}. Enter opens “${all[0].name}”.`;
    this.match(this.found); this.wake();
  }
  pick(i) {
    const n = this.found.length; this.picked = (i + n) % n;
    [...this.list.children].forEach((o, j) => o.setAttribute("aria-selected", String(j === this.picked)));
    if (this.showList) this.input.setAttribute("aria-activedescendant", `found3-${this.picked}`);
    else this.status.textContent = `Enter opens “${this.found[this.picked].name}”.`;
    this.match([this.found[this.picked]]); this.wake();
  }
  hideList() { this.list.hidden = true; this.input.setAttribute("aria-expanded", "false"); this.status.textContent = ""; }
  choose(slug) {
    this.query = this.input.value = ""; this.found = []; this.match([]);
    if (this.goal) this.fill();
    go({ entry: slug, view: "grid" });
  }
  // The best match changed; the model can show it.
  match() {}
}


