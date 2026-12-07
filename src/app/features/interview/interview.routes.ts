import { Routes } from '@angular/router';
import { PageMeta } from '../../core/models/page-meta.model';
import { INTERVIEW_MENU } from './interview.menu';

/** /interview/<key>, one per topic. */
export const INTERVIEW_ROUTES: Routes = (INTERVIEW_MENU.children ?? []).map((item) => ({
  path: (item.route ?? '').slice(1),
  loadComponent: () => import('./interview-page.component'),
  data: {
    title: item.label,
    breadcrumb: [{ label: INTERVIEW_MENU.label }, { label: item.label }],
    topic: item.id.replace(/^interview-/, ''),
  } satisfies PageMeta & { topic: string },
}));
