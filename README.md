<div align="center">

# 📘 Mobile Handbook

**A practical reference for mobile developers.**
Side-by-side comparisons of Flutter with Jetpack Compose, Kotlin Multiplatform, SwiftUI and React Native — plus interview questions by topic.

<a href="https://mobile-handbook.sokhin.site/"><img src="https://img.shields.io/badge/Live_demo-mobile--handbook.sokhin.site-2563EB?style=for-the-badge&logo=googlechrome&logoColor=white" /></a>

![Angular](https://img.shields.io/badge/Angular_21-DD0031?style=flat-square&logo=angular&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)
![PrimeNG](https://img.shields.io/badge/PrimeNG_21-0C3D5E?style=flat-square)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)
![SCSS](https://img.shields.io/badge/SCSS-CC6699?style=flat-square&logo=sass&logoColor=white)
![Vitest](https://img.shields.io/badge/Tested_with-Vitest-6E9F18?style=flat-square&logo=vitest&logoColor=white)

<!-- Add a screenshot: save it as docs/screenshot.png and uncomment the next line -->
<!-- <img src="docs/screenshot.png" alt="Mobile Handbook screenshot" width="860" /> -->

</div>

---

## 🤔 Why I built this

When you know one mobile framework, the hardest part of learning another is mapping concepts: *"What's the SwiftUI version of this Flutter widget?"* Mobile Handbook answers that directly — with side-by-side code, quick-glance tables and practical advice on which framework to choose.

## ✨ Features

- ⚖️ **Framework comparisons** — Flutter vs **Jetpack Compose**, **Kotlin Multiplatform**, **SwiftUI** and **React Native**.
- 📊 **At a glance** — concise tables comparing each concept across frameworks.
- 📖 **Phrasebook** — the same idea written in both frameworks, with syntax-highlighted code.
- 🧭 **Which one to choose** — guidance and common pitfalls for each comparison.
- 🎯 **Interview prep** — questions grouped by topic.
- 🔎 **Search & section tracking** — jump to any concept fast.
- 🌗 **Light & dark themes**, responsive layout with a mobile bottom bar, and translatable menus.

## 🚀 Getting started

```bash
npm install
npm start        # http://localhost:4200
npm run build    # dist/mobile-handbook
npm test
```

> **Windows tip:** run the tests from an uppercase drive path (e.g. `D:\`). From a lowercase `d:\` path, Vitest can fail with *"failed to find the runner"*.

## 🗂️ Project structure

| Path | What it holds |
|---|---|
| `src/app/layout/` | App shell: header, sidebar, breadcrumb, mobile bottom bar, theme customizer |
| `src/app/core/config/menu.config.ts` | The menu — one item per comparison; routes are generated from it |
| `src/app/features/compare/compare-page.*` | The page: overview sections, phrasebook, search, section tracking |
| `src/app/features/compare/ui/` | Hero figure, section menu, highlighted code lines, inline code |
| `src/app/features/compare/compare.utils.ts` | Phrasebook & glance parsers and the syntax highlighter |
| `src/app/features/compare/data/` | All the content |
| `src/styles/_compare.scss` | Per-technology colours, syntax colours and code block styles (light & dark) |

## ✍️ Editing content

All text lives in `src/app/features/compare/data/`:

- `comparisons.data.ts` — the hero, *"Which one to choose"* and pitfalls for each comparison.
- `glance.data.ts` — the *"At a glance"* tables. Each line is `Label ⇒ left ⇒ right`.
- `phrasebook.data.ts` — the phrasebooks (format documented at the top of the file).

Wrap inline code in backticks, e.g. ``uses `tint` ``.

<details>
<summary><b>➕ Adding a new comparison</b></summary>

1. Add a menu item in `menu.config.ts`.
2. Add an entry with the same key to `COMPARISONS`.
3. Add translations for the menu label in `public/i18n/*.json`.

`compare.utils.spec.ts` checks the parsed content against the expected section and row counts. Update `ORIGINAL` in that file when you change content on purpose.

</details>

## 🛣️ Roadmap ideas

- [x] Flutter vs React Native
- [ ] More comparisons
- [ ] More interview topics: state management, testing, CI/CD & mobile security

---

<div align="center">

Written and built by **[Sing Sokhin](https://portfolio.sokhin.site)** · [GitHub](https://github.com/sokhin-devops) · [LinkedIn](https://www.linkedin.com/in/sing-sokhin-a06202302)

</div>
