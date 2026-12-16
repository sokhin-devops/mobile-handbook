import { InjectionToken } from '@angular/core';
import { MenuConfig, MenuItem } from '../models/menu.model';
import { INTERVIEW_MENU } from '../../features/interview/interview.menu';

/** One menu item per comparison. Routes come from features/compare/compare.routes.ts. */
export const COMPARE_MENU: MenuItem[] = [
  {
    id: 'native-kotlin',
    label: 'menu.nativeKotlin',
    shortLabel: 'menuShort.nativeKotlin',
    icon: 'pi pi-android',
    route: '/native-kotlin',
  },
  {
    id: 'kmp',
    label: 'menu.kmp',
    shortLabel: 'menuShort.kmp',
    icon: 'pi pi-share-alt',
    route: '/kmp',
  },
  {
    id: 'swiftui',
    label: 'menu.swiftui',
    shortLabel: 'menuShort.swiftui',
    icon: 'pi pi-apple',
    route: '/swiftui',
  },
  {
    id: 'native-vs-kmp',
    label: 'menu.nativeVsKmp',
    shortLabel: 'menuShort.nativeVsKmp',
    icon: 'pi pi-arrow-right-arrow-left',
    route: '/native-vs-kmp',
  },
  {
    id: 'react-native',
    label: 'menu.reactNative',
    shortLabel: 'menuShort.reactNative',
    icon: 'pi pi-mobile',
    route: '/react-native',
  },
];

/** The comparisons, then the Interview dropdown (features/interview/interview.menu.ts). */
export const MAIN_MENU: MenuItem[] = [...COMPARE_MENU, INTERVIEW_MENU];

/** The guide has no settings pages; the shell still supports a settings menu. */
export const SETTINGS_MENU: MenuItem[] = [];

/** Override with `{ provide: MENU_CONFIG, useValue: {...} }` to change the menus. */
export const MENU_CONFIG = new InjectionToken<MenuConfig>('MENU_CONFIG', {
  providedIn: 'root',
  factory: () => ({ main: MAIN_MENU, settings: SETTINGS_MENU }),
});
