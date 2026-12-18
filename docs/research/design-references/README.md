# Design references for the entry page

Thirteen sites worth looking at before picking the entry page layout, grouped by what they're best at. Two of them (UI Terms and the DevDocs UI Dictionary) are direct competitors, dictionaries of UI names that already have a Scrim entry, so they're the most useful benchmarks. The rest each do one part of an entry page well: aliases, real-world examples, naming differences between systems, keyboard tables, live demos, or etymology. Screenshots were taken with headless Chrome at 1280×900 on 2026-12-18 and show only the top of each page.

The three sites from [#3](https://github.com/pomodorozhong/whats-it-called-dictionary/issues/3) (transitions.dev, Mobbin and the Transition Dial gallery) are included.

## What the prototype could borrow, in short

- **Aliases right under the name.** Every good glossary does this (UI Terms "Also called", Mobbin "Synonyms", Component Gallery "other names", NN/g in parentheses). The prototype already does; keep it above the fold.
- **"What people call it" in plain words.** DevDocs lists informal descriptions such as "the fog that covers the page when a modal opens". This matches the issue's search terms ("the dark see-through layer behind a popup") and is worth a field of its own.
- **A specimen before the prose.** DevDocs and transitions.dev lead with a live demo; UI Terms leads with a large visual. That supports the "demo first" layout.
- **Naming across systems as a table.** DevDocs' "Implementation map" and Open UI's name matrix show the same thing the prototype's "References" list does, but as a table of system → name. The Scrim and Lightbox reports both have a table like this ready.
- **When to use / when not to use.** UI Terms, Mobbin, UI-Patterns and Material all split these. The prototype has only "when to use".
- **A keyboard table and an accessibility contract.** APG's keyboard table is the model; DevDocs condenses it into a short "Accessibility contract".
- **Etymology with a date.** Wiktionary shows the first attestation with a quoted source. That's the shape the anecdote section should take: date, quote, link.
- **Related terms with one-line descriptions**, not bare links (Mobbin, NN/g "See also").
- **Machine-readable copies.** DevDocs offers "View as Markdown", an LLM index and copyable implementation prompts, which fits the prototype's "brief" sentence.

## Dictionaries of UI names (direct competitors)

### UI Terms

[uiterms.com/scrim](https://uiterms.com/scrim/), by Naeem Noor. A "visual dictionary" of about 90 terms in six categories (Layouts 11, Components 45, Patterns 12, Interactions 11, Animations 12) plus an A–Z glossary and "Design eras".

![UI Terms, Scrim entry](screenshots/ui-terms.png)

- Entry sections in order: name, one-line definition, a large visual, a paragraph of explanation, **Also called**, **When to use**, **When not to use**, **Related**, **Source**.
- Its Scrim entry already tells the theatre story in one sentence and names the Material/CSS split, with no sources.
- Borrow: the calm single-column page, the sidebar of categories with counts, and the When / When not pair. Do better: cite the origin claim.

### DevDocs.dev UI Dictionary

[devdocs.dev/ui-dictionary/web/scrim](https://devdocs.dev/ui-dictionary/web/scrim). Entries are filed by platform and category ("Web / overlay").

![DevDocs UI Dictionary, Scrim entry](screenshots/devdocs-ui-dictionary.png)

- Sections: title with subtitle aliases ("Backdrop / dimming layer") and the code name as a chip (`::backdrop`); **Specimen 01: Interactive example** with controls; **Definition**; **What people call it**; **Specimen 02: Anatomy** with numbered parts; copyable **Implementation prompt** and **Debug prompt**; **Implementation map** (CSS `::backdrop`, HTML `<dialog>`, ARIA `aria-modal`, Radix `Dialog.Overlay`); **Accessibility contract**; **Keyboard**; **Common mistakes**; **Related entries**; "View as Markdown" and a "Reviewed" date.
- The closest existing site to what the prototype is building. Borrow: numbered anatomy labels, the implementation map table, "common mistakes", and the reviewed date. It has no history or anecdote, which is this dictionary's gap to fill.

## Pattern glossaries and galleries

### Mobbin glossary

[mobbin.com/glossary/command-palette](https://mobbin.com/glossary/command-palette) and the [glossary index](https://mobbin.com/glossary). Free glossary pages in front of Mobbin's paid screenshot library (the [iOS apps library](https://mobbin.com/search/apps/ios?content_type=apps&sort=popularity) from #3).

![Mobbin glossary, Command Palette entry](screenshots/mobbin-glossary.png)

- Header strip with **Author, Platforms, Synonyms, Examples** (the command palette page lists "Omni Bar, Command Bar" as synonyms, a useful cross-check for #2).
- Sections: "What is a …?" with a definition, benefits and a "fun fact" about its origin; **anatomy** diagram; **design variants**; **when to use**; **"Conflicting UI elements"** (command palette vs search bar); **related terms**, each with a one-line description; previous/next term links.
- Borrow: the metadata strip, "Conflicting UI elements" (the prototype's "easily confused" section), and real-app screenshots as evidence.

### The Component Gallery

[component.gallery/components/modal](https://component.gallery/components/modal/), by Iain Bean. Each component page collects how many design systems implement it.

![Component Gallery, Modal page](screenshots/component-gallery.png)

- Name with other names (Modal: "Dialog, Popup, Modal window"), a short description, then **82 examples** from design systems, each card linking to that system's docs, filterable by tech (React, Web Components) and features (code examples, accessibility, usage guidelines), plus resources and a "name distribution" section.
- Borrow: "name distribution" (how many systems use each name) is exactly the evidence the dictionary needs for "how naming differs". A good source for finding terms to add.

### Open UI component name matrix

[open-ui.org/research/component-matrix](https://open-ui.org/research/component-matrix/). A W3C community group's table of "names of components from various UI works, self cross referenced with each other. Convergence is indicated by color and percentage", plus per-component research pages (Dialog, Popup, Toast, Tooltip).

![Open UI component name matrix](screenshots/open-ui-matrix.png)

- Borrow: the idea of a convergence percentage, and the research pages as citations. Not an entry layout itself.

### NN/g User-Interface Elements: Glossary

[nngroup.com/articles/ui-elements-glossary](https://www.nngroup.com/articles/ui-elements-glossary/), Raluca Budiu and Kara Rivenbark, 28 February 2025.

![NN/g UI elements glossary](screenshots/nng-glossary.png)

- One long page: each entry is a bold term with alternate names in parentheses, a one- or two-sentence definition, an illustrative image, **See also** cross-references and a **Related article** link.
- It defines both "Lightbox" and "Popup (Popover)" as "an overlay that does not occupy the full screen", which shows why the dictionary needs a "how naming differs" section. There's no Scrim entry.
- Borrow: terse definitions and the "See also" habit. It's the model for a compact index view, not a full entry.

### UI-Patterns.com

[ui-patterns.com/patterns/modal-windows](https://ui-patterns.com/patterns/modal-windows), by Anders Toxboe.

![UI-Patterns, Modal pattern](screenshots/ui-patterns.png)

- Classic pattern-library format: **Alternate titles**, **Problem summary** ("The user needs to take an action or cancel the overlay until he can continue interacting with the original page"), **Example**, **Usage**, **Solution**, then rationale and many real screenshots.
- Borrow: the one-line "problem summary" is a good model for the prototype's one-liner. The page is heavy with promotions, which is the thing to avoid.

### transitions.dev library

[transitions.dev/library.html](https://transitions.dev/library.html) (from #3).

![transitions.dev library](screenshots/transitions-dev.png)

- A grid of cards, each with a live preview and an "Animate" button, a name ("Card resize", "Notification badge") and a one-line description, filtered by tabs (All, Essential, AI Agents, Effects, Texts).
- Borrow: the press-to-play demo inside the card, and filter tabs for the index page. Good for finding motion terms (toast, accordion, tooltip) to add.

### Transition Dial animation gallery

[animation-gallery-xi.vercel.app](https://animation-gallery-xi.vercel.app/) (from #3), by Yixiang.

![Transition Dial](screenshots/transition-dial.png)

- A rotary dial of named transitions ("Kaleidoscope Bloom", "Electric Arc Surge"); "Click to play transition".
- A playful browsing interaction rather than an entry layout. Worth borrowing only as an idea for a fun index; the names are invented, so it's not a source of standard terms.

## Reference docs (models for single sections)

### Material Design 3 component pages

[m3.material.io/components/bottom-sheets/overview](https://m3.material.io/components/bottom-sheets/overview).

![Material 3, Bottom sheets](screenshots/m3-bottom-sheets.png)

- A big title and one-line summary over a hero image, then tabs: **Overview, Specs, Guidelines, Accessibility**, with resource links per platform.
- Borrow: tabs per kind of reader (designer vs developer vs accessibility), which the prototype's modal-card layout could use. Its scrim specs live inside each component, not on a page of their own.

### WAI-ARIA APG pattern pages

[w3.org/WAI/ARIA/apg/patterns/dialog-modal](https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/).

![APG, Dialog (Modal) pattern](screenshots/apg-dialog.png)

- **About This Pattern**, **Examples**, **Keyboard Interaction** (a key → action list), **WAI-ARIA Roles, States, and Properties**.
- Borrow: the keyboard section is the model for the prototype's keyboard table; link to APG from every entry that has one.

### MDN reference pages

[developer.mozilla.org/en-US/docs/Web/CSS/::backdrop](https://developer.mozilla.org/en-US/docs/Web/CSS/::backdrop).

![MDN, ::backdrop](screenshots/mdn-backdrop.png)

- Baseline badge ("Widely available ... since March 2022"), one-sentence definition, syntax, examples with live output, specifications, browser compatibility, see also.
- Borrow: a status badge (for the dictionary, maybe "platforms" or "first seen"), and the "Specifications" footer as a model for the references list.

### Wiktionary (and Etymonline)

[en.wiktionary.org/wiki/scrim](https://en.wiktionary.org/wiki/scrim); [etymonline.com/word/scrim](https://www.etymonline.com/word/scrim) (blocked automated fetching, so no screenshot).

![Wiktionary, scrim](screenshots/wiktionary-scrim.png)

- Numbered senses with domain labels ("(theater)", "(photography)"), and an etymology that gives the first attestation with the actual quote and source (1793, *The Statistical Account of Scotland*).
- Borrow: this is the model for the anecdote section. Give each origin claim a date, a quote and a link, and label which sense of the word the UI term borrowed.

## Terms these sites have that the dictionary doesn't yet

From UI Terms' categories, Mobbin's glossary index and transitions.dev: action sheet, accordion, avatar, badge, banner, bottom sheet, chip, combobox, popover, skeleton, toast, tooltip. Bottom sheet, combobox and toast already appear as "related" names in the prototype. Opening `Add entry` issues for these is left for the main session, as #3's second checkbox asks.
