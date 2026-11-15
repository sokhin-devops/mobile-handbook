# App Layout

A reusable, config-driven application shell built with Angular 21, PrimeNG 21, SCSS and Tailwind CSS 4.
Menus, breadcrumbs, sub-tabs and page chrome all come from configuration and route `data`, so the same
layout works for any product without changing components.

## Run it

```bash
npm install
npm start          # ng serve → http://localhost:4200
npm test           # unit tests (Vitest)
npm run build      # production build → dist/layout
```

> `primeng`, `primeicons` and `@primeuix/themes` are pinned to exact versions (21.1.10, 7.0.0, 2.0.3),
> the last MIT-licensed releases. From PrimeNG 22 / primeicons 8 the packages use the commercial
> PrimeUI license and need a license key, so don't upgrade them with `npm update` / `ng update`.

## Add a menu item and a page

Only config changes are needed.

1. **Create the page** (a standalone component with a default export), for example
   `src/app/features/reports/reports.component.ts`.

2. **Add the route** in [src/app/app.routes.ts](src/app/app.routes.ts). The `data` object (`PageMeta`)
   tells the shell what to show:

   ```ts
   {
     path: 'menu-e',
     loadComponent: () => import('./features/reports/reports.component'),
     data: {
       title: 'menu.e',                       // translation key, also used for <title>
       breadcrumb: [{ label: 'menu.e' }],     // Home > MenuE
       // tabs: [{ label: '...', icon: 'pi pi-list', route: '/menu-e/a' }],  // sub-tab bar
       // showDetail: true,                   // shows the Detail toggle
       // fullscreen: true,                   // hides all shell chrome (POS / kiosk)
     } satisfies PageMeta,
   },
   ```

3. **Add the menu item** to `MAIN_MENU` in
   [src/app/core/config/menu.config.ts](src/app/core/config/menu.config.ts):

   ```ts
   { id: 'menu-e', label: 'menu.e', icon: 'pi pi-file', route: '/menu-e' },
   ```

   Use `children` for a dropdown (one level), `permission` to hide it from some users, `group` for a
   section heading in the side layout, and `badge` for a counter.

4. **Add the label** to `public/i18n/en.json` and `public/i18n/km.json`:

   ```json
   "menu": { "e": "MenuE" }
   ```

The header, sidebar, mobile drawer, bottom bar, breadcrumb and active states pick it up automatically.
Settings pages work the same way: add an item to `SETTINGS_MENU` and a child route in
[settings.routes.ts](src/app/features/settings-demo/settings.routes.ts).

To replace the menus without editing the defaults, provide your own config:

```ts
{ provide: MENU_CONFIG, useValue: { main: MY_MENU, settings: MY_SETTINGS_MENU } }
```

## What is where

| Path                    | Contents                                                                                                                                                                       |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `src/app/core/config`   | `MENU_CONFIG`, `APP_OPTIONS` (languages, organisations, layout default), theme presets                                                                                         |
| `src/app/core/services` | `LayoutService` (layout mode, sidebar, detail panel), `ThemeService`, `LanguageService`, `PageMetaService` (route data → breadcrumb/title), `MenuService`, `PermissionService` |
| `src/app/core/utils`    | Pure helpers: menu active state, breadcrumb builder, colour palette/contrast                                                                                                   |
| `src/app/layout`        | Shell, header, sidebar, menu, mobile nav, sub-tabs, breadcrumb, detail panel, settings layout, theme customizer                                                                |
| `src/app/shared/ui`     | `page-toolbar`, `period-selector`, `data-table`, `empty-state`, `stat-card`, `chart-card`, `confirm-delete`                                                                    |
| `src/app/features`      | Demo pages with mock data only (dashboard, list, settings, fullscreen page)                                                                                                    |
| `src/styles`            | `_tokens.scss` (design tokens), `_primeng-theme.ts` (PrimeNG preset), `_overrides.scss`, `tailwind.css`                                                                        |

## Layout and theme

- **Layout mode:** `top` (menu in the header) or `side` (collapsible sidebar). Switch it at runtime from
  the palette popover in the header or SettingC; the default is `defaultLayoutMode` in `APP_OPTIONS`.
  Below `lg` the menu moves into a drawer; below `md` a bottom bar shows the first four items and "More".
- **One menu toggle per screen size:** in the side layout the header's ☰ button is the only
  collapse/expand control (its label and `aria-expanded` follow the state); on tablets it opens the
  drawer; on phones the bottom bar's "More" opens it and the ☰ is hidden.
- **Theme:** the palette button opens a popover with preset swatches, a colour picker and a hex input.
  `ThemeService` builds shades 50–950 from one colour, updates the PrimeNG preset at runtime and sets
  the `--color-primary*` CSS variables used by SCSS and Tailwind (`bg-app-primary`, `text-app-muted`, …).
  The choice is saved in `localStorage` and painted before Angular starts, so there is no colour flash.
- **Header text:** `headerText` in `APP_OPTIONS` sets the header's text colour: `'light'` (white,
  the default, as in the design), `'dark'`, or `'auto'` (whichever has more contrast with the primary
  colour). White on the default green (`#69be28`) is only about 2.3:1, below WCAG AA; use `'auto'` or
  a darker primary colour if that matters for your product. Primary buttons always pick the readable
  colour.
- **Header menu:** labels only; the current section has a darker band and a light underline, and
  dropdowns open as a panel in the header colour, flush under the bar. The side layout, drawer and
  bottom bar keep icons.
- **Dark mode:** `.app-dark` on `<html>`, shared by PrimeNG (`darkModeSelector`) and Tailwind (`dark:`).
  Switching it from the theme popover reveals the new theme as a circle growing out from the switch
  (View Transitions API, `ThemeService.setDarkMode(dark, origin)`). Browsers without view transitions
  and users who prefer reduced motion get an instant switch.
- **App name:** shown in the header as a frosted pill with a solid icon tile (`app.component.html`
  and `.scss`); it follows the header text and primary colours.
- **Loading screen:** while the app starts, `src/index.html` shows the logo in a circle with a
  spinning ring in the saved primary colour (light or dark background). `SplashService` keeps it
  over the app until the first page is ready (page code loaded and rendered, translations and fonts
  in), then fades it out over the finished page, so the user never sees an empty header or content.
  It gives up after 20 seconds so it can never get stuck. To use your own logo, replace the
  `<svg class="app-splash-logo">` there (an `<img src="logo.svg">` with the same class works too),
  and change the header logo in `app.component.html`.

## Scrolling

The shell is exactly one screen tall: the header and breadcrumb never scroll. The content area
scrolls for normal pages (dashboard, forms). List pages put `host: { class: 'app-page-fill' }` on
the routed component and `[fill]="true"` on `app-data-table`; the table then fills the remaining
height, its header row stays visible, only the rows scroll, and the paginator stays at the bottom.
Below `md` the table keeps its natural height and the content area scrolls instead. Scrollbars use
the main client app's style (10px, flat grey thumb; `--scrollbar-*` tokens).

## Typography

- **Fonts:** the same stack as the main client app, `sans-serif, 'KhmerOS_battambang'`: the system
  sans-serif (Arial on Windows) for Latin text, and Khmer OS Battambang for Khmer, self-hosted from
  [src/styles/fonts](src/styles/fonts) via [fonts.css](src/styles/fonts.css). The Khmer font only
  downloads on pages that contain Khmer text. Change `--font-family-base` in `_tokens.scss` to swap.
- **Scale:** one set of tokens in `_tokens.scss`: `2xs` 11px, `xs` 12px, `sm` 13px, `base` 14px
  (body, controls, tables), `md` 16px (card titles), `lg` 18px (page headings), `xl` 22px (stat
  values), `2xl` 28px. Each size has a matching line height; Khmer gets taller lines automatically.
- **Weights:** 400 for text, 500 for interactive labels (menus, buttons, tabs), 600 for titles and
  values. Arial has only regular and bold, so 500 renders regular and 600 renders bold; the header
  menu uses 600 to match the main app. Active menu items change colour, not weight.
- **Using it:** in templates use Tailwind `text-xs` … `text-2xl`; in SCSS use
  `@use 'typography' as type;` then `@include type.text(sm);`, `@include type.weight(medium);` or
  `@include type.heading(lg);`. PrimeNG reads the same tokens through the preset. Avoid raw pixel
  font sizes.

## Reusable components

| Component              | Inputs and slots                                                                                                                                          |
| ---------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `app-shell`            | slots `[logo]`, `[headerActions]`                                                                                                                         |
| `app-menu`             | `items`, `orientation` (`horizontal` / `vertical`), `collapsed`                                                                                           |
| `app-page-toolbar`     | `showPeriod`, `showFilter`, `showRefresh`, `[(period)]`, `[(filter)]`, `filterOptions`, `(refresh)`; slots `[left]`, `[actions]`                          |
| `app-data-table`       | `columns`, `rows`, `selectable`, `loading`, `[(selection)]`, `pageSize` (25), `pageSizeOptions`, `fill`; templates `#cell`, `#rowActions`; slot `[empty]` |
| `app-loader`           | `label` (translated), `size` (`md` / `sm`): the logo with a spinning ring; `app-data-table` shows it while `loading`                                      |
| `app-empty-state`      | `icon`, `title`, `description`; slot `[action]`                                                                                                           |
| `app-stat-card`        | `icon`, `label`, `value`, `tone` (`peach`, `teal`, `lavender`, `sky`, `mint`, `pink`)                                                                     |
| `app-chart-card`       | `title`, `legend`; the chart is projected                                                                                                                 |
| `app-detail-panel`     | `[(open)]`; slots `[start]`, `[end]`                                                                                                                      |
| `app-settings-layout`  | `menu` (defaults to `SETTINGS_MENU`); slot `[footerAction]`                                                                                               |
| `ConfirmDeleteService` | `ask({ header, message, params })` → `Promise<boolean>`                                                                                                   |
