# Entry page prototype

A working prototype of one dictionary entry page in three layouts, built from the mockups in the folder above. It holds two real entries (Omnibar and Scrim) and four Lorem ipsum placeholders; two placeholders fill every field and two leave the optional ones out.

Live at https://pomodorozhong.github.io/whats-it-called-dictionary/ (the static mockups are at [/mockups/](https://pomodorozhong.github.io/whats-it-called-dictionary/mockups/)). The `Pages` workflow in `.github/workflows/pages.yml` rebuilds it on every push to `main` or `proto/entry-page-mockups` that touches `prototypes/`.

## Layouts

Switch with the bar at the top, or with the URL:

- `?prototype=1`: dictionary page. A list of every term on the left; the entry starts with its visual, then its name.
- `?prototype=2`: demo first. The visual stays pinned on the left and can switch to a look-alike term; the facts sit in tabs.
- `?prototype=3`: modal card. A grid of terms; an entry opens as a modal over it, or a sheet on phones.

Add `&entry=<slug>` to open an entry, such as `?prototype=3&entry=scrim`. In layouts 2 and 3 the brief sentence sits behind a "Copy prompt" button, which copies a prompt built from the entry's fields. "Show field names" in the top bar tags each block with the entry field it shows.

## Run it

```sh
npm ci
npm run dev       # development server
npm run build     # writes one self-contained dist/index.html
```

`dist/index.html` has its styles and scripts built in, so it also opens straight from disk.

## Where things are

- `src/data/entries.js`: the entries and their fields.
- `src/layouts/`: one file per layout.
- `src/components/`: the visual and its demos (omnibar, scrim), shared sections, and the top bar.
- `src/lib/`: URL state, copy buttons, and HTML helpers.
