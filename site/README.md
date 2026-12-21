# Site

The dictionary site, live at https://pomodorozhong.github.io/whats-it-called-dictionary/. The `Pages` workflow in `.github/workflows/pages.yml` rebuilds it on every push to `main` that touches `site/`.

It uses a master-detail layout: the list of terms on the left and the picked entry on the right. On phones it shows one at a time, with a link back to the list. Open an entry with `?entry=<slug>`, such as `?entry=scrim`.

Add `?fixtures=<n>` to also list `n` Lorem ipsum placeholder entries, up to 100 (larger numbers are capped at 100), for checking how the layout copes with more terms and with entries that leave optional fields out. Every other one fills all the fields; the rest leave the optional ones out. `?fixtures=4` gives the four hand-picked ones. Links inside the site keep the flag. Without it, a placeholder's slug counts as an unknown entry, like any slug that isn't in the list: wide screens show the first entry and phones show the list of terms.

Add `?mockups=1` (or `?mockups=true`) to also list the mockup entries in `src/data/mockups.js`. They try out new fields before the entry format is settled, and show a "Mockup" badge. The first is Concentricity (`?mockups=1&entry=concentricity`), which tries a `rule` (the formula), `cases` (right and wrong drawings of a pill inside a rounded rectangle), `code` (one tab per platform), and a visual with sliders. Only the default layout shows those new fields. Links inside the site keep the flag. Without it, `?entry=concentricity` counts as an unknown entry.

Add `?fields=1` (or `?fields=true`) to tag each block of an entry with the name of the entry field it shows, such as `one-liner` or `brief sentence`. Links inside the site keep it too.

## Prototype layouts

Two layouts from the entry page prototype are still here for comparison, behind `?prototype=<n>`:

- `?prototype=1`: demo first. The visual stays pinned on the left and can switch to a look-alike term; the facts sit in tabs.
- `?prototype=2`: modal card. A grid of terms; an entry opens as a modal over it, or a sheet on phones.

The prototype's dictionary page layout isn't here, because the default layout covers it. Numbers are counted from 1 again, so they differ from the old prototype's: its 2 is now 1, and its 3 is now 2.

They show the layout on its own, with no bar or switcher: change the layout, the entry or the other flags in the URL. The flags combine, such as `?prototype=2&fixtures=20&fields=1`.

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
- `src/layouts/`: the default layout, and the prototype layouts in `prototypes/`.
- `src/components/`: the visual and its demos (omnibar, scrim, concentricity), the shared sections, and the sections only mockup entries use.
- `src/lib/`: URL state, copy buttons, and HTML helpers.
