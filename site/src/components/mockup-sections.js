// Sections for fields that only mockup entries try out (rule, cases, code). Each returns ""
// when its field is missing, so the entry modal can call them for every entry. The badge and note
// for entries that aren't finished are here too.
import { esc, field } from "../lib/html.js";
import { caseDrawing } from "./concentricity-demo.js";

// "Mockup" for an entry that tries new fields, "Draft" for one with unchecked text (data/drafts.js).
export function statusBadge(entry, cls = "") {
  const label = entry.mockup ? "Mockup" : entry.draft ? "Draft" : "";
  return label && `<span class="rounded-full border border-dashed border-accent px-2 py-px text-[11px] font-medium text-accent ${cls}">${label}</span>`;
}

const ISSUES = "https://github.com/pomodorozhong/whats-it-called-dictionary/issues/";

export function statusNote(entry) {
  const note = entry.mockup ? "This entry tries out new fields; its format isn't settled."
    : entry.draft ? `Nobody has checked this text yet. <a class="underline" href="${ISSUES}${entry.issue}">Issue #${entry.issue}</a> tracks the real entry.` : "";
  return note && field(entry.mockup ? "mockup" : "draft", `<p class="text-sm text-muted">${statusBadge(entry, "mr-1.5")}${note}</p>`);
}

export function rule(entry) {
  if (!entry.rule) return "";
  return field("rule (formula · note)", `<div class="grid gap-1 rounded-lg bg-fill px-4 py-3">
    <p class="font-mono text-[1.05rem]">${esc(entry.rule.formula)}</p>
    ${entry.rule.note ? `<p class="text-sm text-muted">${esc(entry.rule.note)}</p>` : ""}</div>`);
}

const VERDICT = {
  right: ["Right", "border-good text-good"],
  wrong: ["Wrong", "border-bad text-bad"],
  careful: ["Careful", "border-warn text-warn"],
};

export function cases(entry) {
  if (!entry.cases?.length) return "";
  return field("cases (drawing · verdict · note)", entry.cases.map((c) => {
    const [label, cls] = VERDICT[c.verdict];
    return `<figure class="grid content-start gap-2 rounded-xl border border-line p-3">
      ${caseDrawing(c)}
      <figcaption class="grid gap-1 text-sm">
        <span class="flex flex-wrap items-center gap-1.5"><span class="rounded-full border px-2 py-px text-[11px] font-semibold ${cls}">${label}</span><b>${esc(c.title)}</b></span>
        <span>${esc(c.note)}</span>
        ${c.unsourced ? `<span class="text-xs text-muted">No source yet: worked out from the rule.</span>` : ""}
      </figcaption></figure>`;
  }).join(""), "grid gap-3 sm:grid-cols-2");
}

export function code(entry) {
  if (!entry.code?.length) return "";
  const id = `code-${entry.slug}`;
  const tabs = entry.code.map((c, i) => `<button type="button" role="tab" data-code-tab="${i}" id="${id}-tab-${i}" aria-controls="${id}-panel-${i}"
      aria-selected="${i === 0}" class="border-b-2 border-transparent px-3 py-1.5 text-sm text-muted aria-selected:border-ink aria-selected:text-ink">${esc(c.label)}</button>`).join("");
  const panels = entry.code.map((c, i) => `<pre role="tabpanel" id="${id}-panel-${i}" aria-labelledby="${id}-tab-${i}" data-code-panel="${i}" ${i ? "hidden" : ""}
      class="overflow-x-auto rounded-lg bg-fill p-3 text-[13px] leading-relaxed"><code>${esc(c.text)}</code></pre>`).join("");
  return field("code (one tab per platform)", `<div data-code-tabs class="grid gap-2"><div role="tablist" class="flex gap-1 border-b border-line">${tabs}</div>${panels}</div>`);
}

// The code tabs work wherever a layout puts them.
document.addEventListener("click", (e) => {
  const tab = e.target.closest("[data-code-tab]");
  if (!tab) return;
  const box = tab.closest("[data-code-tabs]");
  box.querySelectorAll("[data-code-tab]").forEach((t) => t.setAttribute("aria-selected", String(t === tab)));
  box.querySelectorAll("[data-code-panel]").forEach((p) => { p.hidden = p.dataset.codePanel !== tab.dataset.codeTab; });
});
