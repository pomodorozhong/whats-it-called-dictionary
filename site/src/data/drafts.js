// Draft entries: real terms from the "Add entry" issues, with a drawing and unchecked text.
// They're the first entries ?fixtures=<n> adds, before the Lorem ipsum ones, and show a "Draft" badge.
//
// When a term gets its real entry in entries.js under the same slug, the draft stops showing.
// "Replace a draft with real content" in site/README.md has the steps, including deleting it here.
//
// issue is the "Add entry" issue. The drawings are in src/components/drawings.js, by slug.

const draft = (issue, name, category, oneLiner, aliases) => ({
  slug: name.toLowerCase().replace(/ /g, "-"),
  name, category, oneLiner, aliases, issue,
  draft: true,
  visual: { kind: "drawing" },
});

export const drafts = [
  draft(6, "Split button", "Elements", "A default action, with an arrow beside it for related ones.",
    ["split dropdown button", "a button and a dropdown stuck together", "button with an arrow on the side"]),
  draft(7, "Section index", "Elements", "The strip of letters on a long list that jumps to a section.",
    ["alphabet index", "A–Z index", "jump bar", "letters down the right side of a list"]),
  draft(8, "Masonry layout", "Elements", "Equal columns with cards of different heights packed tightly.",
    ["Pinterest layout", "waterfall layout", "staggered grid", "cards with different heights and no gaps"]),
  draft(9, "Input protector", "Mechanisms", "A control that ignores clicks right after it appears.",
    ["misclick protection", "click delay", "input cooldown", "a button that ignores clicks"]),
  draft(10, "Calendar heatmap", "Elements", "One small square per day, darker when more happened.",
    ["contribution graph", "streak calendar", "year in pixels", "the grid of little green squares"]),
  draft(11, "Concentricity", "Mechanisms", "Nested round corners that share the same centre.",
    ["nested border radius", "inner radius", "why the rounded button inside my rounded card looks wrong"]),
  draft(12, "Safe triangle", "Mechanisms", "Keeps a submenu open while the pointer moves diagonally to it.",
    ["menu aim", "hover intent", "prediction cone", "menu that doesn't close when I move diagonally"]),
  draft(13, "Progressive disclosure", "Mechanisms", "Show the few common options first and the rest on request.",
    ["show more", "advanced options", "hide the advanced stuff until it's needed"]),
  draft(14, "Vertical stepper", "Elements", "A column of steps that shows what's done, current and next.",
    ["progress tracker", "order tracker", "circles with a line through them showing order status"]),
  draft(15, "60-30-10 rule", "Mechanisms", "Three colours in fixed shares: 60% main, 30% second, 10% accent.",
    ["limited color palette", "color restraint", "too many colors on one screen"]),
  draft(16, "Stable click targets", "Mechanisms", "Controls that stay where they are while you click them.",
    ["layout stability", "target stability", "the button moved as I clicked it"]),
  draft(17, "8-point grid", "Mechanisms", "Every size and gap is a multiple of 8.",
    ["8pt grid", "spacing scale", "spacing system", "everything in multiples of 8"]),
  draft(18, "Timeline", "Elements", "Events along a line in time order.",
    ["milestone timeline", "history timeline", "the line with dates and events along it"]),
  draft(19, "Modal", "Elements", "A surface on top of the page that blocks it until you finish.",
    ["dialog box", "popup", "modal window", "the box that pops up and blocks the page"]),
  draft(20, "Liquid glass", "Elements", "A see-through surface that bends the picture behind it.",
    ["refractive glass", "glassmorphism", "lens effect", "see-through card like real glass"]),
  draft(21, "Master-detail", "Elements", "A list on one side; the item you pick opens on the other.",
    ["list-detail", "split view", "two-pane layout", "list on the left opens on the right"]),
];
