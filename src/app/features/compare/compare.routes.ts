import { Routes } from '@angular/router';
import { PageMeta } from '../../core/models/page-meta.model';
import { COMPARE_MENU } from '../../core/config/menu.config';

/** One route per comparison, keyed like the menu items (`/native-kotlin`, …). */
export const COMPARE_ROUTES: Routes = COMPARE_MENU.map((item) => ({
  path: item.id,
  loadComponent: () => import('./compare-page.component'),
  data: {
    title: item.label,
    breadcrumb: [{ label: item.label }],
    comparison: item.id,
  } satisfies PageMeta & { comparison: string },
}));
