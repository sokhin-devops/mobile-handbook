import { Routes } from '@angular/router';
import { PageMeta } from './core/models/page-meta.model';
import { SETTINGS_ROUTES } from './features/settings-demo/settings.routes';

/**
 * Every page declares its chrome (title, breadcrumb, sub-tabs, detail toggle,
 * fullscreen) in `data`; the shell renders it. Every page is lazy-loaded.
 */
export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'menu-a' },
  {
    path: 'menu-a',
    loadComponent: () => import('./features/dashboard/dashboard.component'),
    data: { title: 'menu.a', breadcrumb: [{ label: 'menu.a' }] } satisfies PageMeta,
  },
  {
    path: 'menu-b',
    data: {
      title: 'menu.b',
      breadcrumb: [{ label: 'menu.b' }],
      showDetail: true,
    } satisfies PageMeta,
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'item-1' },
      {
        path: 'item-1',
        loadComponent: () => import('./features/list-demo/list-demo.component'),
        data: { title: 'menu.b1', breadcrumb: [{ label: 'menu.b1' }] } satisfies PageMeta,
      },
      {
        path: 'item-2',
        loadComponent: () => import('./features/list-demo/list-demo.component'),
        data: {
          title: 'menu.b2',
          breadcrumb: [{ label: 'menu.b2' }],
          variant: 'empty',
        } satisfies PageMeta & { variant: 'empty' },
      },
    ],
  },
  {
    path: 'menu-c',
    loadComponent: () => import('./features/list-demo/list-demo.component'),
    data: { title: 'menu.c', breadcrumb: [{ label: 'menu.c' }] } satisfies PageMeta,
  },
  {
    path: 'menu-d',
    data: { title: 'menu.d', breadcrumb: [{ label: 'menu.d' }] } satisfies PageMeta,
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'item-1' },
      {
        path: 'item-1',
        loadComponent: () => import('./features/kiosk-demo/kiosk-launcher.component'),
        data: { title: 'menu.d1', breadcrumb: [{ label: 'menu.d1' }] } satisfies PageMeta,
      },
    ],
  },
  ...SETTINGS_ROUTES,
  {
    path: 'page-a',
    loadComponent: () => import('./features/kiosk-demo/kiosk.component'),
    data: { title: 'page.a', fullscreen: true } satisfies PageMeta,
  },
  {
    path: '**',
    loadComponent: () => import('./features/not-found/not-found.component'),
    data: { title: 'notFound.title', breadcrumb: [{ label: 'notFound.title' }] } satisfies PageMeta,
  },
];
