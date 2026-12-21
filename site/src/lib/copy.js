// Copy buttons: data-copy-prompt="<slug>" copies a prompt built from the entry,
// data-copy-text="<text>" copies that text, data-copy-link copies the current URL.
import { bySlug } from "../data/entries.js";

export function buildPrompt(entry) {
  const lines = [];
  const aka = entry.aliases?.length ? ` (also called ${entry.aliases.slice(0, 3).join(", ")})` : "";
  lines.push(`Build a UI element: ${entry.name}${aka}.`);
  lines.push(`What it is: ${entry.oneLiner}`);
  if (entry.agentPrompt) lines.push(`Requirement: ${entry.agentPrompt}`);
  if (entry.keyboard?.length) lines.push(`Keyboard: ${entry.keyboard.map(([k, d]) => `${k}: ${d.toLowerCase()}`).join("; ")}.`);
  if (entry.a11y) lines.push(`Accessibility: ${entry.a11y}`);
  const lookalikes = (entry.related ?? []).filter((r) => r.diff);
  if (lookalikes.length) lines.push(`Don't confuse it with: ${lookalikes.map((r) => r.name).join(", ")}.`);
  return lines.join("\n");
}

async function writeClipboard(text) {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    const ta = Object.assign(document.createElement("textarea"), { value: text });
    ta.style.cssText = "position:fixed;opacity:0";
    document.body.append(ta);
    ta.select();
    const ok = document.execCommand("copy");
    ta.remove();
    return ok;
  }
}

document.addEventListener("click", async (e) => {
  const btn = e.target.closest("[data-copy-prompt],[data-copy-text],[data-copy-link]");
  if (!btn) return;
  let text;
  if (btn.dataset.copyPrompt) text = buildPrompt(bySlug[btn.dataset.copyPrompt]);
  else if (btn.dataset.copyText) text = btn.dataset.copyText;
  else text = location.href;
  const ok = await writeClipboard(text);
  const label = btn.querySelector("[data-label]") ?? btn;
  const before = label.textContent;
  label.textContent = ok ? "Copied" : "Copy failed";
  setTimeout(() => { label.textContent = before; }, 1400);
});
