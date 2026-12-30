// Mockup entries: entries that try out new fields before the entry format is settled.
// They're listed only with ?mockups=1, and show a "Mockup" badge.
//
// New fields tried here, shown as folds in the entry modal:
// - rule: { formula, note }, the entry's rule as a formula.
// - cases: drawings marked right, wrong or careful. scene is what concentricity-demo.js draws:
//   R is the card's radius; inner is a nested card ({ kind: "card", d, r }) or a pill
//   ({ kind: "pill", place: "corner" | "side", d, h, radii? }), with d the inset and h the pill height.
//   unsourced marks a case worked out from the rule rather than taken from a source.
// - code: [{ label, text }], one tab per platform.

const CSS = `.card {
  --radius: 24px;
  --inset: 12px;
  border-radius: var(--radius);
  padding: var(--inset);
}

/* A nested card: the outer radius minus the inset, never below 0. */
.card > .inner {
  border-radius: max(0px, calc(var(--radius) - var(--inset)));
}

/* A pill in the card's corner: its radius is fixed at half its height,
   so the inset comes from the pill instead. */
.card > .pill {
  --pill-height: 24px;
  position: absolute;
  top: max(0px, calc(var(--radius) - var(--pill-height) / 2));
  right: max(0px, calc(var(--radius) - var(--pill-height) / 2));
  height: var(--pill-height);
  border-radius: calc(var(--pill-height) / 2);
}`;

const SWIFTUI = `// The card declares its shape; ConcentricRectangle takes each corner's
// radius from it: the card's radius minus the distance to its corner.
ZStack(alignment: .topTrailing) {
    CardContent()
    Button("Close", systemImage: "xmark") { dismiss() }
        .labelStyle(.iconOnly)
        .padding(10)
        .background(.thinMaterial, in: ConcentricRectangle())
        .padding(12) // the inset
}
.containerShape(.rect(cornerRadius: 24))`;

export const mockupEntries = [
  {
    slug: "concentricity",
    name: "Concentricity",
    category: "Mechanisms",
    mockup: true,
    aliases: ["concentric corners", "concentric radius", "nested border radius", "nested rounded corners", "inner radius", "ConcentricRectangle"],
    oneLiner: "Rounded shapes nested inside each other share their corners' centres, so the gap between them stays even all the way round.",
    explanation: [
      "When a rounded shape sits inside another, its corners should curve around the same centre as the outer corners. Then the band between the two edges stays the same width along the sides and around the corners.",
      "In practice the inner radius is the outer radius minus the inset, where the inset counts padding and border width. Using the same radius for both makes the gap pinch at the corners, and the inner shape looks too round. Apple made it a core rule of its 2025 design language, where controls, toolbars, windows and even the screen's own corners nest this way.",
    ],
    visual: { kind: "concentricity" },
    rule: {
      formula: "inner radius = outer radius − inset",
      note: "Clamp it at 0 when the inset is larger than the outer radius. A pill's radius is fixed at half its height, so for a pill turn it round: inset = outer radius − pill height ÷ 2.",
    },
    cases: [
      {
        title: "Same radius inside and out",
        verdict: "wrong",
        note: "The inner corner curves around a different centre, so the gap pinches at the corner and the inner card looks too round.",
        scene: { R: 28, inner: { kind: "card", d: 12, r: 28 } },
      },
      {
        title: "Nested card, concentric",
        verdict: "right",
        note: "28 − 12 = 16: both corners share one centre and the gap stays 12 all the way round.",
        scene: { R: 28, inner: { kind: "card", d: 12, r: 16 } },
      },
      {
        title: "Pill in a corner",
        verdict: "right",
        note: "The same inset from both edges, picked from the pill: 28 − 24 ÷ 2 = 16. The pill's end then shares the corner's centre.",
        scene: { R: 28, inner: { kind: "pill", place: "corner", d: 16, h: 24 } },
        unsourced: true,
      },
      {
        title: "Pill along a side",
        verdict: "right",
        note: "Away from the corners there's no curve to match, so concentricity doesn't apply. Keep the same inset from the edge as elsewhere in the card.",
        scene: { R: 28, inner: { kind: "pill", place: "side", d: 12, h: 24 } },
        unsourced: true,
      },
      {
        title: "Inset too small for the pill",
        verdict: "wrong",
        note: "A 6 inset is less than 28 − 12 = 16, so the pill's end pushes into the corner's curve. Make the card rounder (6 + 12 = 18 fits) rather than breaking concentricity.",
        scene: { R: 28, inner: { kind: "pill", place: "corner", d: 6, h: 24 } },
        unsourced: true,
      },
      {
        title: "Fixed inset, mixed corners",
        verdict: "careful",
        note: "When the inset can't change and 20 − 12 = 8 is less than the pill's 12, keep the concentric 8 on the corner side and round the other corners to a capsule. SwiftUI's per-corner options allow this.",
        scene: { R: 20, inner: { kind: "pill", place: "corner", d: 12, h: 24, radii: [12, 8, 12, 12] } },
        unsourced: true,
      },
    ],
    agentPrompt: "Make the close button concentric with the sheet: place it 12 pt from the top and trailing edges, and set its radius to the sheet's radius minus 12 pt.",
    code: [
      { label: "CSS", text: CSS },
      { label: "SwiftUI", text: SWIFTUI },
    ],
    references: [
      { calls: "concentricity", title: "Apple, WWDC25 “Meet the new design system”", url: "https://developer.apple.com/videos/play/wwdc2025/356/" },
      { calls: "ConcentricRectangle", title: "Apple, SwiftUI ConcentricRectangle", url: "https://developer.apple.com/documentation/swiftui/concentricrectangle" },
      { calls: "concentric corner radii", title: "Apple, SwiftUI GeometryProxy.concentricCornerRadii", url: "https://developer.apple.com/documentation/swiftui/geometryproxy/concentriccornerradii" },
      { calls: "concentric layout", title: "Apple HIG, layout", url: "https://developer.apple.com/design/human-interface-guidelines/layout" },
      { calls: "nested rounded corners", title: "Cloud Four, the math behind nesting rounded corners", url: "https://cloudfour.com/thinks/the-math-behind-nesting-rounded-corners/" },
      { calls: "nested border radius", title: "Frontend Masters, the classic border radius advice", url: "https://frontendmasters.com/blog/the-classic-border-radius-advice-plus-an-unusual-trick/" },
    ],
    related: [
      { name: "Corner smoothing", diff: "Changes the shape of a single corner's curve so it eases into the straight edge. It says nothing about how nested corners line up." },
      { name: "Squircle", diff: "A shape between a square and a circle, made with smoothed corners. It can be nested concentrically or not." },
      { name: "Continuous corner", diff: "Apple's name for a smoothed corner (.continuous in SwiftUI): a corner style, not a nesting rule." },
      { name: "Border radius", diff: "The CSS property that sets a corner's radius. Concentricity is a rule for picking its value on the inner shape." },
      { name: "Liquid glass" },
      { name: "8-point grid" },
    ],
  },
];
