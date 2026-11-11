# PLAIN.md: Reusable App Layout (Angular + PrimeNG + SCSS + Tailwind)

## 1. Goal

Build a **reusable, config-driven application shell** that matches the reference screenshots: a coloured top navbar, a sub-tab bar, a breadcrumb row, a page toolbar, a data table with an empty state, dashboard stat cards, and a settings page with a left side menu.

**Do not use any brand or business names.** Use generic names only: `MenuA`, `MenuB` (with children `MenuB1`, `MenuB2`), `MenuC`, `Page A`, `Org Name`. The layout must work for any product by changing config, not code.

## 2. Tech stack

| Concern | Choice |
|---|---|
| Framework | Angular (latest stable), standalone components, signals, new control flow (`@if`, `@for`) |
| UI kit | PrimeNG (latest, matching the Angular version), themed with `definePreset` |
| Styling | SCSS for component styles and design tokens, Tailwind CSS for layout and utilities |
| Tailwind and PrimeNG | `tailwindcss-primeui` plugin; set the CSS layer order so Tailwind utilities can override PrimeNG |
| Icons | `primeicons` |
| Charts | PrimeNG Chart (Chart.js) |
| i18n | Transloco or ngx-translate. Every label comes from translation keys, with a language switcher in the header |
| Package manager | npm |

Rules:
- Every component must be standalone and use `ChangeDetectionStrategy.OnPush`.
- Use `inject()` instead of constructor injection.
- Do not use `any`. Turn on strict TypeScript.
- Use Tailwind for spacing, flex and grid. Use SCSS for anything that needs tokens, states or deep PrimeNG overrides.

## 3. Reference layout (from the images)

Build these regions, top to bottom:

1. **Header (top navbar)**: a solid primary-colour bar, 48px tall.
   - Left: logo slot, then the main menu items. The active item has a light underline.
   - Menu items with children open a dropdown. Show a small chevron on them.
   - Right: organisation switcher (dropdown), settings icon, notification bell, language pill.
2. **Sub-tab bar** (optional per page): small tabs with an icon and a green underline on the active one. It sits directly under the header on a white background.
3. **Breadcrumb row**: a home icon, then separators, then the current page. A "Detail" toggle on the far right expands or collapses an info panel.
4. **Detail panel** (collapsible): two columns of key information, for example an avatar, a title and contact lines on one side, and a second block on the other. The content is projected, not hardcoded.
5. **Page toolbar** (a card): period selector (previous arrow, year dropdown, next arrow), a filter dropdown, a refresh button. On the right: a split "download" button, a primary "Add New" button and a danger outline "Delete" button.
6. **Data table**: light grey header row, optional row checkboxes, an action column, and sorting where relevant. When there are no rows, show the empty state: an icon, a bold title, a grey description and a primary button.
7. **Dashboard**: a collapsible "Getting Started" row and a period selector, then a row of 6 pastel stat cards. Below them are one wide chart card and one narrow chart card.
8. **Settings layout**: a left side menu (icon, label, active item highlighted in light primary), a content area with a search box and table on the right, and a danger action pinned to the bottom of the side menu.

## 4. Layout modes

Support both layouts through one setting, so the shell can switch without changing pages:

```ts
export type LayoutMode = 'top' | 'side';
```

- `top`: the main menu is in the header, as in the screenshots.
- `side`: the same menu config renders as a collapsible left sidebar (full labels or icon-only).
- On screens below `md`, both modes collapse to a drawer or a bottom bar of the 4–5 most important items plus a "More" item.
- Provide a `fullscreen` route flag that hides the shell chrome, for screens such as a POS or a kiosk.

## 5. Menu model (generic, config-driven)

All menus come from one typed config. No menu names are hardcoded in components.

```ts
export interface MenuItem {
  id: string;                 // unique key, e.g. 'menu-a'
  label: string;              // translation key, e.g. 'menu.a'
  icon?: string;              // primeicons class, e.g. 'pi pi-home'
  route?: string;             // router link; omit for parents
  children?: MenuItem[];      // one level of nesting is enough
  badge?: string | number;
  permission?: string;        // optional: hide when the user lacks it
  hidden?: boolean;
  group?: string;             // used by the side layout for section headings
}
```

Example config (names stay generic):

```ts
export const MAIN_MENU: MenuItem[] = [
  { id: 'menu-a', label: 'menu.a', icon: 'pi pi-home', route: '/menu-a' },
  { id: 'menu-b', label: 'menu.b', icon: 'pi pi-briefcase', children: [
      { id: 'menu-b1', label: 'menu.b1', route: '/menu-b/item-1' },
      { id: 'menu-b2', label: 'menu.b2', route: '/menu-b/item-2' },
  ]},
  { id: 'menu-c', label: 'menu.c', icon: 'pi pi-users', route: '/menu-c' },
  { id: 'menu-d', label: 'menu.d', icon: 'pi pi-chart-bar', children: [
      { id: 'menu-d1', label: 'menu.d1', route: '/menu-d/item-1' },
  ]},
];

export const SETTINGS_MENU: MenuItem[] = [
  { id: 'setting-a', label: 'setting.a', icon: 'pi pi-building', route: '/settings/a' },
  { id: 'setting-b', label: 'setting.b', icon: 'pi pi-user', route: '/settings/b' },
  { id: 'setting-c', label: 'setting.c', icon: 'pi pi-sliders-h', route: '/settings/c' },
];
```

Rules:
- Provide the menus through an injection token (`MENU_CONFIG`) so apps can override them.
- A parent is active when any child route is active.
- Sync the active item, breadcrumb and sub-tabs from the router.

## 6. Route metadata

Pages declare their own chrome through `data`:

```ts
export interface PageMeta {
  title: string;                  // translation key
  breadcrumb?: { label: string; route?: string }[];
  tabs?: { label: string; icon?: string; route: string }[];  // sub-tab bar
  showDetail?: boolean;           // shows the Detail toggle
  fullscreen?: boolean;           // hides shell chrome
}
```

The shell reads `ActivatedRoute` data and renders the breadcrumb and sub-tabs automatically. Pages should never build them by hand.

## 6.1 Settings entry and settings page

The **last item at the end of the header** is an icon-only gear button. It is not part of `MAIN_MENU`. Clicking it opens the settings page, which has its own **left menu** (see reference image 2).

### Header button

```html
<p-button
  icon="pi pi-cog"
  [rounded]="true"
  [text]="true"
  severity="contrast"
  routerLink="/settings"
  routerLinkActive="is-active"
  [pTooltip]="'header.settings' | transloco"
  tooltipPosition="bottom"
  [attr.aria-label]="'header.settings' | transloco" />
```

- It sits at the right end of the header, next to the notification bell and language pill.
- While any `/settings/**` route is active, the button shows an active state (a light background circle) and no main menu item is highlighted.
- Show or hide it with `permission: 'settings.view'`.

### Routes

```ts
export const SETTINGS_ROUTES: Routes = [
  {
    path: 'settings',
    loadComponent: () => import('./layout/settings-layout/settings-layout.component')
      .then(m => m.SettingsLayoutComponent),
    data: { title: 'setting.title', breadcrumb: [{ label: 'setting.title' }] } satisfies PageMeta,
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'a' },   // opens the first menu item
      { path: 'a', loadComponent: () => import('./features/settings-demo/setting-a.component') },
      { path: 'b', loadComponent: () => import('./features/settings-demo/setting-b.component') },
      { path: 'c', loadComponent: () => import('./features/settings-demo/setting-c.component') },
    ],
  },
];
```

### Page structure

```
+--------------------------------------------------+
| Header (same shell, gear button shows active)    |
+--------------------------------------------------+
| Home > Setting                                   |
+----------------+---------------------------------+
| SettingA  (on) |  Page title | search | refresh  |
| SettingB       |  --------------------------------|
| SettingC       |  Table, form or any child page   |
|                |                                  |
| [Danger action]|                                  |
+----------------+---------------------------------+
```

- **Left menu:** about 240px wide, white background, a border on the right. Each item has an icon and a label. The active item has a light primary background and primary text. Items come from `SETTINGS_MENU`, so adding one needs only config.
- **Danger action:** pinned to the bottom of the left menu, in a red outline, for example "Leave Business". It is projected through the `[footerAction]` slot and asks for confirmation before running.
- **Content area:** a `router-outlet` for the child pages. Each child page can use the shared `page-toolbar`, `data-table` and `empty-state`.
- **Same shell:** the header stays visible and there is no sub-tab bar. The breadcrumb shows `Home > Setting`, and can add the active item name as a third level.
- **Mobile (below `md`):** the left menu becomes a dropdown (`p-select`) at the top of the content, or an off-canvas drawer opened by a "Menu" button.
- **Deep links:** every settings item has its own URL, so a refresh or a shared link opens the same page and highlights the same menu item.

### Settings menu config (generic names)

```ts
export const SETTINGS_MENU: MenuItem[] = [
  { id: 'setting-a', label: 'setting.a', icon: 'pi pi-building', route: '/settings/a' },
  { id: 'setting-b', label: 'setting.b', icon: 'pi pi-user',     route: '/settings/b' },
  { id: 'setting-c', label: 'setting.c', icon: 'pi pi-sliders-h', route: '/settings/c' },
];
```

## 6.2 Theme customizer (p-button + p-popover)

Add an icon-only `p-button` (palette icon) in the header, **just before the gear button**. Clicking it opens a `p-popover` where the user changes the primary colour, either from preset swatches or with a custom colour. The gear button keeps its own job (it opens the settings page).

### Header button and popover

```html
<p-button icon="pi pi-palette" [rounded]="true" [text]="true" severity="contrast"
          (onClick)="themePopover.toggle($event)"
          [attr.aria-label]="'header.theme' | transloco" />

<p-popover #themePopover [style]="{ width: '18rem' }">
  <app-theme-customizer />
</p-popover>
```

### Popover content (`app-theme-customizer`)

1. **Title:** "Primary colour".
2. **Preset swatches:** a row or grid of round colour buttons (about 8 presets, for example green, blue, indigo, purple, pink, red, orange, teal). The selected swatch shows a check icon. Clicking a swatch applies the colour immediately.
3. **Custom colour:**
   - `p-colorpicker` (hex format, inline or in an overlay) for picking visually.
   - `p-inputtext` showing the hex value (for example `#69be28`) next to a small preview square.
   - The picker and the text input stay in sync. Typing a valid hex applies it. Accept `#RGB` and `#RRGGBB`, and show an invalid state with a short message if it can't be parsed.
4. **Optional:** a dark mode `p-toggleswitch`.
5. **Reset button:** `p-button` (text style) that restores the default primary colour.

### Applying the colour

- Generate a full palette (shades `50` to `950`) from the single chosen colour, then call PrimeNG's `updatePrimaryPalette()` from the theme package (`@primeng/themes`, or `@primeuix/themes` in newer versions). All PrimeNG components re-colour at runtime without a reload.
- In the same step, update the CSS variables from `_tokens.scss` (`--color-primary`, `--color-primary-600`, `--color-primary-50`) so the header, Tailwind utilities and SCSS also follow.
- Put this logic in `ThemeService` (signals: `primaryColor`, `darkMode`). The component only reads and sets signals.
- Persist the choice in `localStorage` and restore it on app start, before first render if possible, to avoid a colour flash.
- Palette helper (a simple starting point, which can be refined later):

```ts
// 500 = chosen colour; lighter shades mix with white, darker shades mix with black
export function buildPalette(hex: string): Record<string, string> {
  const mix = (c: string, t: string, w: number) => /* blend two hex colours by weight w */ c;
  return {
    50: mix(hex, '#ffffff', 0.92), 100: mix(hex, '#ffffff', 0.82),
    200: mix(hex, '#ffffff', 0.66), 300: mix(hex, '#ffffff', 0.48),
    400: mix(hex, '#ffffff', 0.24), 500: hex,
    600: mix(hex, '#000000', 0.12), 700: mix(hex, '#000000', 0.26),
    800: mix(hex, '#000000', 0.40), 900: mix(hex, '#000000', 0.54),
    950: mix(hex, '#000000', 0.68),
  };
}
```

### Rules

- Header text and icons stay readable. If the chosen colour is too light for white text, switch the header text to dark automatically (check contrast), or warn the user.
- The popover is keyboard accessible (Tab to swatches, Enter or Space to select, Escape to close) and each swatch has an `aria-label` with its colour name.
- No hardcoded colour names in components. The preset list lives in config (`THEME_PRESETS: { id: string; label: string; hex: string }[]`).
- On mobile, the popover is full width, or the customizer opens in a bottom sheet.

## 7. Folder structure

```
src/
  app/
    core/
      config/            # MENU_CONFIG, layout config, app config
      services/          # layout.service.ts (signals), theme.service.ts
      models/            # menu.model.ts, page-meta.model.ts
    layout/
      app-shell/         # root: header + (sidebar) + router-outlet
      app-header/        # logo slot, main menu, right-side actions
      app-sidebar/       # alternate menu renderer for side mode
      menu/              # recursive menu-item component (top and side)
      sub-tabs/
      breadcrumb/
      detail-panel/      # collapsible, content projection
      settings-layout/   # side menu + content outlet
      theme-customizer/  # popover content: swatches, colour picker, hex input, reset
    shared/
      ui/
        page-toolbar/    # period selector, filter, actions slot
        data-table/      # wrapper around p-table with empty state
        empty-state/
        stat-card/
        chart-card/
        confirm-delete/  # wrapper around p-confirmDialog
    features/
      dashboard/         # demo only, built from shared components
      list-demo/         # demo only: toolbar + table + empty state
      settings-demo/
  styles/
    _tokens.scss         # colour, spacing, radius, shadow variables
    _primeng-theme.ts    # definePreset
    _overrides.scss      # PrimeNG deep overrides (kept small)
    styles.scss          # Tailwind layers + imports
```

## 8. Design tokens

Define tokens once as CSS variables in `_tokens.scss` and map them in the Tailwind config, so SCSS, Tailwind and PrimeNG all use the same values.

| Token | Value (starting point) |
|---|---|
| `--color-primary` | `#69be28` |
| `--color-primary-600` | `#4f9a1a` |
| `--color-primary-50` | `#eaf6df` |
| `--color-surface` | `#ffffff` |
| `--color-bg` | `#f4f6f8` |
| `--color-border` | `#e5e7eb` |
| `--color-text` | `#1f2a37` |
| `--color-muted` | `#6b7280` |
| `--color-danger` | `#e5484d` |
| `--radius` | `10px` (cards), `8px` (controls) |
| Stat card tints | peach `#fde8c8`, teal `#bfe3e6`, lavender `#dcdaf8`, sky `#c9e7fb`, mint `#bdecd0`, pink `#fbe1e4` |

Requirements:
- Create a custom PrimeNG preset from the tokens (extend Aura or Lara). Do not hand-override PrimeNG colours in SCSS.
- Support dark mode with a `.app-dark` class on `html`, and set `darkModeSelector` in the PrimeNG config.
- Changing `--color-primary` must re-colour the header, buttons, active states and focus rings.

## 9. Reusable components (public API)

Keep inputs minimal and use content projection for anything that varies.

| Component | Inputs and slots |
|---|---|
| `app-shell` | `layoutMode` (signal from `LayoutService`); slots: `[logo]`, `[headerActions]` |
| `app-menu` | `items: MenuItem[]`, `orientation: 'horizontal' \| 'vertical'`, `collapsed` |
| `page-toolbar` | `showPeriod`, `showFilter`, `showRefresh`; outputs `periodChange`, `filterChange`, `refresh`; slots `[left]`, `[actions]` |
| `data-table` | `columns`, `rows`, `selectable`, `loading`; outputs `selectionChange`; slots `[rowActions]`, `[empty]` |
| `empty-state` | `icon`, `title`, `description`; slot `[action]` |
| `stat-card` | `icon`, `label`, `value`, `tone` (`peach \| teal \| lavender \| sky \| mint \| pink`) |
| `chart-card` | `title`, `legend`; slot for the chart |
| `detail-panel` | `open` (model signal); slots `[start]`, `[end]` |
| `settings-layout` | `menu: MenuItem[]`; slot `[footerAction]` for the danger button |

## 10. Behaviour and quality rules

- **Responsive:** `lg` and up shows the full layout. Below that, the header menu moves into a drawer. Tables scroll horizontally inside their own container.
- **Accessibility:** keyboard navigation for dropdown menus (arrow keys, Escape), `aria-current="page"` on the active item, visible focus rings, and enough colour contrast for white text on the primary colour.
- **State:** `LayoutService` holds `layoutMode`, `sidebarCollapsed`, `detailOpen` and `theme` as signals, and persists them in `localStorage`.
- **Performance:** lazy-load every feature route with `loadChildren` or `loadComponent`.
- **No business logic** in layout or shared components. Demo features use mock data only.
- **Naming:** use the prefix `app-` for selectors. Keep one component per folder with its own `.ts`, `.html` and `.scss`.
- **Tests:** unit tests for the menu active-state logic, the breadcrumb builder and `data-table` empty-state rendering.

## 11. Build phases (Claude Code should go in this order)

1. **Scaffold:** create the Angular project, install PrimeNG, `primeicons`, Tailwind and `tailwindcss-primeui`. Configure the CSS layer order, the `provideAnimationsAsync` and PrimeNG providers, and strict mode.
2. **Tokens and theme:** `_tokens.scss`, the Tailwind config mapping, the PrimeNG preset and the dark mode toggle.
3. **Core models and config:** `MenuItem`, `PageMeta`, `MENU_CONFIG` and `LayoutService`.
4. **Menu component:** recursive, supports both orientations, children dropdowns and active-state sync.
5. **Shell:** `app-header`, `app-shell`, `breadcrumb`, `sub-tabs` and `detail-panel`, all driven by route `data`.
6. **Side layout mode** and mobile behaviour (drawer and bottom bar), plus the `fullscreen` flag.
7. **Shared UI:** `page-toolbar`, `data-table`, `empty-state`, `stat-card`, `chart-card` and `confirm-delete`.
8. **Settings layout** with its side menu and the pinned danger action.
9. **Demo pages:** the dashboard, one list page with the empty state, and one settings page. Use `MenuA`, `MenuB`, `MenuB1` and so on.
10. **Polish:** accessibility pass, tests, and a short `README` explaining how to add a menu item and a new page.

## 12. Acceptance criteria

- Adding a menu item and its route requires changing **config only**, with no component edits.
- Switching `layoutMode` between `top` and `side` works at runtime without a reload.
- Changing the primary colour token re-themes the whole app, including PrimeNG components.
- No brand or business names appear anywhere in code, config or translations.
- The list demo, dashboard demo and settings demo visually match the reference screenshots in structure and spacing.
- Clicking the gear `p-button` at the end of the header opens `/settings` with the left menu, the first item is selected, and refreshing the page keeps the same item selected.
- Clicking the palette `p-button` opens a `p-popover`. Choosing a swatch, using the colour picker or typing a valid hex into the input re-colours the whole app immediately, and the choice is still applied after a page refresh. Reset restores the default.
- Lighthouse accessibility score is 90 or higher on the demo pages.