# Site

The dictionary site, live at https://pomodorozhong.github.io/whats-it-called-dictionary/. The `Pages` workflow in `.github/workflows/pages.yml` rebuilds it on every push to `main` that touches `site/`.

It uses a master-detail layout: the list of terms on the left and the picked entry on the right. On phones it shows one at a time, with a link back to the list. Open an entry with `?entry=<slug>`, such as `?entry=scrim`.

## Run it

```sh
npm ci
npm run dev       # development server
npm run build     # writes one self-contained dist/index.html
```

`dist/index.html` has its styles and scripts built in, so it also opens straight from disk.

## Where things are

- `src/data/entries.js`: the entries and their fields.
- `src/layouts/`: the page layout.
- `src/components/`: the visual and its demos (omnibar, scrim), and the shared sections.
- `src/lib/`: URL state, copy buttons, and HTML helpers.
