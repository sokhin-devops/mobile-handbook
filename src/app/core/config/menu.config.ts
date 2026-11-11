import { InjectionToken } from '@angular/core';
import { MenuConfig, MenuItem } from '../models/menu.model';

export const MAIN_MENU: MenuItem[] = [
  { id: 'menu-a', label: 'menu.a', icon: 'pi pi-home', route: '/menu-a' },
  {
    id: 'menu-b',
    label: 'menu.b',
    icon: 'pi pi-briefcase',
    children: [
      { id: 'menu-b1', label: 'menu.b1', icon: 'pi pi-list', route: '/menu-b/item-1' },
      { id: 'menu-b2', label: 'menu.b2', icon: 'pi pi-inbox', route: '/menu-b/item-2' },
    ],
  },
  { id: 'menu-c', label: 'menu.c', icon: 'pi pi-users', route: '/menu-c' },
  {
    id: 'menu-d',
    label: 'menu.d',
    icon: 'pi pi-chart-bar',
    group: 'menu.groupMore',
    children: [{ id: 'menu-d1', label: 'menu.d1', icon: 'pi pi-desktop', route: '/menu-d/item-1' }],
  },
];

export const SETTINGS_MENU: MenuItem[] = [
  { id: 'setting-a', label: 'setting.a', icon: 'pi pi-building', route: '/settings/a' },
  { id: 'setting-b', label: 'setting.b', icon: 'pi pi-user', route: '/settings/b' },
  { id: 'setting-c', label: 'setting.c', icon: 'pi pi-sliders-h', route: '/settings/c' },
];

/** Override with `{ provide: MENU_CONFIG, useValue: {...} }` to change the menus. */
export const MENU_CONFIG = new InjectionToken<MenuConfig>('MENU_CONFIG', {
  providedIn: 'root',
  factory: () => ({ main: MAIN_MENU, settings: SETTINGS_MENU }),
});
