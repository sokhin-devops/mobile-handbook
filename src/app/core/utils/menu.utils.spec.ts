import { MenuItem } from '../models/menu.model';
import {
  cleanUrl,
  filterMenu,
  findActiveTrail,
  groupMenu,
  isMenuItemActive,
  matchesRoute,
  primaryRoute,
} from './menu.utils';

/** A nested menu fixture, independent of the app menu (which has no children). */
const MAIN_MENU: MenuItem[] = [
  { id: 'menu-a', label: 'menu.a', icon: 'pi pi-home', route: '/menu-a' },
  {
    id: 'menu-b',
    label: 'menu.b',
    children: [
      { id: 'menu-b1', label: 'menu.b1', route: '/menu-b/item-1' },
      { id: 'menu-b2', label: 'menu.b2', route: '/menu-b/item-2' },
    ],
  },
  { id: 'menu-c', label: 'menu.c', route: '/menu-c' },
  {
    id: 'menu-d',
    label: 'menu.d',
    group: 'menu.groupMore',
    children: [{ id: 'menu-d1', label: 'menu.d1', route: '/menu-d/item-1' }],
  },
];

const menuB = MAIN_MENU.find((item) => item.id === 'menu-b') as MenuItem;
const menuA = MAIN_MENU.find((item) => item.id === 'menu-a') as MenuItem;

describe('menu utils', () => {
  describe('cleanUrl / matchesRoute', () => {
    it('strips query, fragment and trailing slash', () => {
      expect(cleanUrl('/menu-a/?x=1#top')).toBe('/menu-a');
      expect(cleanUrl('/')).toBe('/');
    });

    it('matches the route itself and its children only', () => {
      expect(matchesRoute('/menu-a', '/menu-a')).toBe(true);
      expect(matchesRoute('/menu-a', '/menu-a/details?tab=2')).toBe(true);
      expect(matchesRoute('/menu-a', '/menu-ab')).toBe(false);
      expect(matchesRoute('/menu-a', '/menu-b')).toBe(false);
    });
  });

  describe('isMenuItemActive', () => {
    it('activates a leaf on its own route', () => {
      expect(isMenuItemActive(menuA, '/menu-a')).toBe(true);
      expect(isMenuItemActive(menuA, '/menu-c')).toBe(false);
    });

    it('activates a parent when any child route is active', () => {
      expect(isMenuItemActive(menuB, '/menu-b/item-2')).toBe(true);
      expect(isMenuItemActive(menuB, '/menu-c')).toBe(false);
    });

    it('activates no main menu item on settings pages', () => {
      expect(MAIN_MENU.some((item) => isMenuItemActive(item, '/settings/a'))).toBe(false);
    });
  });

  it('findActiveTrail returns the parent then the active child', () => {
    expect(findActiveTrail(MAIN_MENU, '/menu-b/item-1').map((item) => item.id)).toEqual([
      'menu-b',
      'menu-b1',
    ]);
    expect(findActiveTrail(MAIN_MENU, '/unknown')).toEqual([]);
  });

  describe('filterMenu', () => {
    const items: MenuItem[] = [
      { id: 'a', label: 'a', route: '/a' },
      { id: 'b', label: 'b', route: '/b', hidden: true },
      { id: 'c', label: 'c', route: '/c', permission: 'c.view' },
      {
        id: 'd',
        label: 'd',
        children: [{ id: 'd1', label: 'd1', route: '/d/1', permission: 'd.view' }],
      },
    ];

    it('drops hidden items, items without permission and empty parents', () => {
      expect(filterMenu(items, () => false).map((item) => item.id)).toEqual(['a']);
    });

    it('keeps everything the user may see', () => {
      expect(filterMenu(items, () => true).map((item) => item.id)).toEqual(['a', 'c', 'd']);
    });
  });

  it('primaryRoute falls back to the first child route', () => {
    expect(primaryRoute(menuB)).toBe('/menu-b/item-1');
    expect(primaryRoute(menuA)).toBe('/menu-a');
  });

  it('groupMenu keeps order and splits on the group key', () => {
    const groups = groupMenu(MAIN_MENU);
    expect(groups.map((group) => group.group)).toEqual([undefined, 'menu.groupMore']);
    expect(groups[0]?.items.map((item) => item.id)).toEqual(['menu-a', 'menu-b', 'menu-c']);
  });
});
