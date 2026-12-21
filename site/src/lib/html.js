// Tiny helpers for building HTML strings.

const ESC = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
export const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ESC[c]);

// Wraps content in a block tagged with its entry field name (shown when "field names" is on).
export function field(name, inner, cls = "", { tag = "div", attrs = "" } = {}) {
  return `<${tag} class="f ${cls}" data-field="${esc(name)}" ${attrs}>${inner}</${tag}>`;
}

// Renders `code` spans for text written with backticks or typical code tokens in the data.
export function rich(s) {
  return esc(s)
    .replace(/(role=&quot;\w+&quot;|aria-[a-z]+|::backdrop|backdrop-filter|&lt;dialog&gt;)/g, "<code class=\"text-[0.9em]\">$1</code>");
}
