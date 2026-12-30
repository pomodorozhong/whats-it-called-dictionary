# Site

The dictionary site, live at https://pomodorozhong.github.io/whats-it-called-dictionary/. The `Pages` workflow in `.github/workflows/pages.yml` rebuilds it on every push to `main` that touches `site/`.

It shows a grid of terms, with a search box and category filters. An entry opens as a modal over the grid, or as a sheet on phones, and closes back to it. Open an entry with `?entry=<slug>`, such as `?entry=scrim`.

Add `?fixtures=<n>` to also list `n` placeholder entries, up to 100 (larger numbers are capped at 100), for checking how the layout copes with more terms and with entries that leave optional fields out. The first ones are the drafts in `src/data/drafts.js`: real terms from the "Add entry" issues, each with a drawing, unchecked text and a "Draft" badge. After the drafts come Lorem ipsum entries; every other one fills all the fields, and the rest leave the optional ones out. `?fixtures=16` gives all the drafts, and `?fixtures=20` adds four Lorem ipsum entries. Links inside the site keep the flag. Without it, a placeholder's slug counts as an unknown entry, like any slug that isn't in the list: the grid shows with no entry open.

Add `?mockups=1` (or `?mockups=true`) to also list the mockup entries in `src/data/mockups.js`. They try out new fields before the entry format is settled, and show a "Mockup" badge. The first is Concentricity (`?mockups=1&entry=concentricity`), which tries a `rule` (the formula), `cases` (right and wrong drawings of a pill inside a rounded rectangle), `code` (one tab per platform), and a visual with sliders. The entry modal shows those new fields as folds. Links inside the site keep the flag. Without it, `?entry=concentricity` counts as an unknown entry.

Add `?fields=1` (or `?fields=true`) to tag each block of an entry with the name of the entry field it shows, such as `one-liner` or `agent prompt`. Links inside the site keep it too.

Add `?3d-prototype=<n>` to try a 3D cover that opens into the grid (issues #30, #31, #34 and #43). Drag the model to turn it, click it to open it, or search before it opens. The opened view adds `view=grid` to the URL, so Back returns to the cover, and a link with `entry=<slug>` skips the cover.

- `?3d-prototype=1`: a card wheel. Drag up or down to flip cards; search spins the wheel to the answer.
- `?3d-prototype=2`: a cloth book stamped in gold. The best match replaces the title on the cover, and the book opens into a two-page home view. On screens under 900px wide, only its right page fits.
- `?3d-prototype=3`: a thick dictionary with letters cut into its edge. Point at a letter to part the pages there and see its first word. Press it, or type it while the book has focus, to open the book there. Search parts the pages at the answer's letter in the same way, and the home view is a dictionary's columns, in alphabetical order.

The site has few entries so far, so add `&fixtures=16` to see a prototype with more. The prototypes have one colour theme and load their fonts from Google Fonts.

The flags combine, such as `?fixtures=20&mockups=1&fields=1`.

## Replace a draft with real content

Each draft in `src/data/drafts.js` stands in for one "Add entry" issue, given in its first argument. When that entry is ready:

1. Add the entry to the `real` list in `src/data/entries.js`, with the same `slug` as the draft (such as `split-button`). From then on the draft no longer shows, so the term never appears twice.
2. Write the text from the issue and its sources. The draft's one-liner and aliases are unchecked, so don't copy them without checking them.
3. Choose the visual. To keep the draft's drawing, set `visual: { kind: "drawing" }`. For a live demo, add one to `src/components/` and name it in `src/components/visual.js`; then delete the draft's drawing from `src/components/drawings.js` if nothing else uses it.
4. Delete the draft from `src/data/drafts.js`, and lower the `?fixtures=16` count in this file by one.
5. Open the site with and without `?fixtures=16`. The term shows once each time, with no "Draft" badge.

When the last draft is gone, delete `drafts.js` and its import in `src/data/fixtures.js`.

## Run it

```sh
npm ci
npm run dev       # development server
npm run build     # writes one self-contained dist/index.html
```

`dist/index.html` has its styles and scripts built in, so it also opens straight from disk.

## Where things are

- `src/data/entries.js`: the entries and their fields.
- `src/data/drafts.js`: drafts of real terms, the first entries `?fixtures=<n>` shows.
- `src/data/fixtures.js`: the Lorem ipsum entries that `?fixtures=<n>` shows after the drafts.
- `src/data/mockups.js`: the mockup entries shown with `?mockups=1`.
- `src/layouts/modal-card.js`: the layout: the grid and the entry modal.
- `src/components/drawings.js`: the drafts' line drawings.
- `src/components/`: the visual and its demos (omnibar, scrim, concentricity), the shared sections, and the sections only mockup entries use.
- `src/prototypes-3d/`: the 3D covers shown with `?3d-prototype=<n>`. `cover.js` is what they share: turning, opening and search. `book.js` opens a book into the flat pages with no visible change: its pages hold copies of the real ones, and the camera ends exactly on them.
- `src/lib/`: URL state, copy buttons, and HTML helpers.
