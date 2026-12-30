// CSS 3D building blocks. A group is a zero-size 3D origin; faces and boxes are centred on it, in px.
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const mix = (a, b, t) => a + (b - a) * t;
export const ease = (t) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);
// How far p is through the part of the clock from a to b, 0 to 1.
export const seg = (p, a, b) => clamp((p - a) / (b - a));
export const at = (x = 0, y = 0, z = 0) => `translate3d(${x}px,${y}px,${z}px)`;
export const calm = matchMedia("(prefers-reduced-motion: reduce)");

export function el(tag, cls = "", html = "") {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (html) e.innerHTML = html;
  return e;
}

export function group(parent, transform = "") {
  const g = el("div", "g3");
  g.style.transform = transform;
  parent.append(g);
  return g;
}

export function face(parent, w, h, transform = "", cls = "", html = "") {
  const f = el("div", `face ${cls}`, html);
  f.style.cssText = `width:${w}px;height:${h}px;left:${-w / 2}px;top:${-h / 2}px;transform:${transform}`;
  parent.append(f);
  return f;
}

export function box(parent, w, h, d, transform = "", cls = "") {
  const g = group(parent, transform);
  const side = (name, a, b, turn, out) => face(g, a, b, `${turn} translateZ(${out / 2}px)`, `${cls} side-${name}`);
  return {
    group: g,
    front: side("front", w, h, "", d),
    back: side("back", w, h, "rotateY(180deg)", d),
    right: side("right", d, h, "rotateY(90deg)", w),
    left: side("left", d, h, "rotateY(-90deg)", w),
    top: side("top", w, d, "rotateX(90deg)", h),
    bottom: side("bottom", w, d, "rotateX(-90deg)", h),
  };
}
