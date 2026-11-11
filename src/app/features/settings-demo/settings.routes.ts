import { Routes } from '@angular/router';
import { PageMeta } from '../../core/models/page-meta.model';

/**
 * /settings opens the settings layout with its left menu; '' redirects to the
 * first item, and every item has its own URL so refresh and deep links keep
 * the same item selected.
 */
export const SETTINGS_ROUTES: Routes = [
  {
    path: 'settings',
    loadComponent: () => import('./settings-page.component'),
    data: { title: 'setting.title', breadcrumb: [{ label: 'setting.title' }] } satisfies PageMeta,
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'a' },
      {
        path: 'a',
        loadComponent: () => import('./setting-a.component'),
        data: { title: 'setting.a', breadcrumb: [{ label: 'setting.a' }] } satisfies PageMeta,
      },
      {
        path: 'b',
        loadComponent: () => import('./setting-b.component'),
        data: { title: 'setting.b', breadcrumb: [{ label: 'setting.b' }] } satisfies PageMeta,
      },
      {
        path: 'c',
        loadComponent: () => import('./setting-c.component'),
        data: { title: 'setting.c', breadcrumb: [{ label: 'setting.c' }] } satisfies PageMeta,
      },
    ],
  },
];
