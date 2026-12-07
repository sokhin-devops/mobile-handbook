import { Routes } from '@angular/router';
import { PageMeta } from './core/models/page-meta.model';
import { COMPARE_ROUTES } from './features/compare/compare.routes';
import { INTERVIEW_ROUTES } from './features/interview/interview.routes';

/**
 * Every page declares its chrome (title, breadcrumb) in `data`; the shell
 * renders it. Every page is lazy-loaded.
 */
export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'native-kotlin' },
  ...COMPARE_ROUTES,
  { path: 'interview', pathMatch: 'full', redirectTo: 'interview/flutter' },
  ...INTERVIEW_ROUTES,
  {
    path: '**',
    loadComponent: () => import('./features/not-found/not-found.component'),
    data: { title: 'notFound.title', breadcrumb: [{ label: 'notFound.title' }] } satisfies PageMeta,
  },
];
