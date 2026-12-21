# Site

The dictionary site, live at https://pomodorozhong.github.io/whats-it-called-dictionary/. The `Pages` workflow in `.github/workflows/pages.yml` rebuilds it on every push to `main` that touches `site/`.

It shows a grid of terms, with a search box and category filters. An entry opens as a modal over the grid, or as a sheet on phones, and closes back to it. Open an entry with `?entry=<slug>`, such as `?entry=scrim`.

Add `?fixtures=<n>` to also list `n` Lorem ipsum placeholder entries, up to 100 (larger numbers are capped at 100), for checking how the layout copes with more terms and with entries that leave optional fields out. Every other one fills all the fields; the rest leave the optional ones out. `?fixtures=4` gives the four hand-picked ones. Links inside the site keep the flag. Without it, a placeholder's slug counts as an unknown entry, like any slug that isn't in the list: the grid shows with no entry open.

Add `?mockups=1` (or `?mockups=true`) to also list the mockup entries in `src/data/mockups.js`. They try out new fields before the entry format is settled, and show a "Mockup" badge. The first is Concentricity (`?mockups=1&entry=concentricity`), which tries a `rule` (the formula), `cases` (right and wrong drawings of a pill inside a rounded rectangle), `code` (one tab per platform), and a visual with sliders. The entry modal shows those new fields as folds. Links inside the site keep the flag. Without it, `?entry=concentricity` counts as an unknown entry.

Add `?fields=1` (or `?fields=true`) to tag each block of an entry with the name of the entry field it shows, such as `one-liner` or `brief sentence`. Links inside the site keep it too.

The flags combine, such as `?fixtures=20&mockups=1&fields=1`.

## Run it

```sh
npm ci
npm run dev       # development server
npm run build     # writes one self-contained dist/index.html
```

`dist/index.html` has its styles and scripts built in, so it also opens straight from disk.

## Where things are

- `src/data/entries.js`: the entries and their fields.
- `src/data/fixtures.js`: the placeholder entries shown with `?fixtures=<n>`.
- `src/data/mockups.js`: the mockup entries shown with `?mockups=1`.
- `src/layouts/modal-card.js`: the layout: the grid and the entry modal.
- `src/components/`: the visual and its demos (omnibar, scrim, concentricity), the shared sections, and the sections only mockup entries use.
- `src/lib/`: URL state, copy buttons, and HTML helpers.
