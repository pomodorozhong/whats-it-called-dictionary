// Scrim visual: "annotated" shows the dialog open with labels; "try" lets you open it,
// dismiss it by tapping the scrim or pressing Esc, and change the scrim's opacity.

function fakeApp() {
  return `<div class="absolute inset-0 grid grid-rows-[auto_1fr] bg-paper" inert>
      <div class="flex items-center gap-2 border-b border-line px-3 py-2"><div class="size-3 rounded-full bg-line"></div><div class="h-2 w-24 rounded bg-line"></div></div>
      <div class="grid grid-cols-2 gap-2 p-3">
        ${'<div class="rounded-md bg-fill p-2"><div class="mb-1.5 h-12 rounded bg-line"></div><div class="h-1.5 w-3/4 rounded bg-line"></div></div>'.repeat(4)}
      </div></div>`;
}

export function renderScrim(stage, mode) {
  const annotated = mode === "annotated";
  stage.innerHTML = `
    <div class="w-full max-w-md">
      <div data-frame class="relative h-64 overflow-hidden rounded-xl border border-line">
        ${fakeApp()}
        <div data-scrim class="absolute inset-0 ${annotated ? "" : "hidden"} transition-opacity" style="background: rgb(0 0 0 / 0.4)"></div>
        <div data-surface role="dialog" aria-modal="true" aria-label="Example dialog"
          class="absolute left-1/2 top-1/2 w-3/5 -translate-x-1/2 -translate-y-1/2 rounded-lg bg-paper p-3 text-sm shadow-xl ${annotated ? "" : "hidden"}">
          <b>Discard draft?</b><p class="mt-1 text-xs text-muted">Your changes will be lost.</p>
          <div class="mt-2 flex justify-end gap-1.5"><button data-close class="rounded border border-line px-2 py-0.5 text-xs">Cancel</button><button data-close class="rounded bg-ink px-2 py-0.5 text-xs text-paper">Discard</button></div>
        </div>
        ${annotated ? `
          <span class="absolute left-3 top-3 rounded bg-accent px-1.5 text-[11px] font-semibold text-white">① scrim</span>
          <span class="absolute bottom-[22%] left-1/2 -translate-x-1/2 rounded bg-accent px-1.5 text-[11px] font-semibold text-white">② surface</span>` : ""}
        ${annotated ? "" : `<button data-open class="absolute bottom-3 right-3 rounded-full bg-accent px-3 py-1.5 text-xs font-medium text-white shadow">Open dialog</button>`}
      </div>
      ${annotated
        ? `<p class="mt-3 text-xs text-muted">① dims and blocks the page behind &nbsp; ② the surface that has focus</p>`
        : `<label class="mt-3 flex items-center gap-2 text-xs text-muted">Scrim opacity <input data-opacity type="range" min="0" max="80" value="40" class="flex-1 accent-[var(--accent)]"> <output data-out class="w-8 tabular-nums">40%</output></label>`}
    </div>`;
  if (annotated) return;

  const scrim = stage.querySelector("[data-scrim]");
  const surface = stage.querySelector("[data-surface]");
  const openBtn = stage.querySelector("[data-open]");
  const range = stage.querySelector("[data-opacity]");
  const out = stage.querySelector("[data-out]");

  const setOpen = (open) => {
    scrim.classList.toggle("hidden", !open);
    surface.classList.toggle("hidden", !open);
    openBtn.classList.toggle("hidden", open);
    (open ? surface.querySelector("[data-close]") : openBtn).focus();
  };
  openBtn.addEventListener("click", () => setOpen(true));
  scrim.addEventListener("click", () => setOpen(false));
  surface.querySelectorAll("[data-close]").forEach((b) => b.addEventListener("click", () => setOpen(false)));
  surface.addEventListener("keydown", (e) => {
    // preventDefault keeps a surrounding <dialog> (the entry modal) from closing too.
    if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); setOpen(false); }
  });
  range.addEventListener("input", () => {
    scrim.style.background = `rgb(0 0 0 / ${range.value / 100})`;
    out.textContent = `${range.value}%`;
  });
}

export function scrimThumb() {
  return `<div class="relative h-full w-4/5 overflow-hidden rounded border border-line bg-paper">
    <div class="grid grid-cols-2 gap-1 p-1.5">${'<div class="h-6 rounded bg-line"></div>'.repeat(4)}</div>
    <div class="absolute inset-0 bg-black/40"></div>
    <div class="absolute left-1/2 top-1/2 h-8 w-3/5 -translate-x-1/2 -translate-y-1/2 rounded bg-paper shadow-lg ring-1 ring-line"></div></div>`;
}
