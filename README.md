# Mobile Handbook

An Angular app for mobile developers: side-by-side comparisons of Flutter with Jetpack Compose, Kotlin Multiplatform and SwiftUI (ported from `../Mobile Frameworks Compared.html`), plus interview questions by topic. It uses the App Layout shell (`D:\Project_Learning\applayout`): Angular 21, PrimeNG 21, SCSS and Tailwind CSS 4.

## Run

```bash
npm install
npm start          # http://localhost:4200
npm run build      # dist/mobile-handbook
npm test
```

On Windows, run the tests from an uppercase `D:\` path. From a lowercase `d:\` path, Vitest can fail with "failed to find the runner".

## Where things are

| Path | What it holds |
|---|---|
| `src/app/layout/` | The App Layout shell: header, sidebar, breadcrumb, mobile bottom bar and theme customizer |
| `src/app/core/config/menu.config.ts` | The menu: one item per comparison. Routes are generated from it |
| `src/app/features/compare/compare-page.*` | The page: overview sections, the phrasebook, search and section tracking |
| `src/app/features/compare/ui/` | Hero figure, section menu, highlighted code lines and inline code |
| `src/app/features/compare/compare.utils.ts` | Phrasebook and glance parsers and the syntax highlighter |
| `src/app/features/compare/data/` | All the content (see below) |
| `src/styles/_compare.scss` | The colour for each technology, the syntax colours and the code block styles, in light and dark |

## Editing content

All the text is in `src/app/features/compare/data/`:

- `comparisons.data.ts`: the hero, "Which one to choose" and the pitfalls for each comparison.
- `glance.data.ts`: the "At a glance" tables. Each line is `Label ⇒ left ⇒ right`.
- `phrasebook.data.ts`: the phrasebooks. The format is described at the top of the file.

Wrap inline code in backticks, for example ``uses `tint` ``.

To add a comparison:

1. Add a menu item in `menu.config.ts`.
2. Add an entry with the same `key` to `COMPARISONS`.
3. Add translations for the menu label in `public/i18n/*.json`.

`compare.utils.spec.ts` checks the parsed content against the section and row counts from the original HTML. Update `ORIGINAL` in that file when you change the content on purpose.
