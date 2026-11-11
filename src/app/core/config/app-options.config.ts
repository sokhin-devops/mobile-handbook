import { InjectionToken } from '@angular/core';
import {
  HeaderTextMode,
  LanguageOption,
  LayoutMode,
  OrganizationOption,
} from '../models/layout.model';

export interface AppOptions {
  /** Translation key for the product name shown next to the logo. */
  appName: string;
  languages: LanguageOption[];
  defaultLanguage: string;
  defaultLayoutMode: LayoutMode;
  /**
   * Header text colour. 'light' (white) matches the design; on light primary
   * colours such as the default green it is below WCAG AA contrast (about 2.3:1).
   * 'auto' switches to dark text when white would be hard to read.
   */
  headerText: HeaderTextMode;
  organizations: OrganizationOption[];
  /** How many main menu items the mobile bottom bar shows before "More". */
  bottomBarItemCount: number;
  /** Permission that shows the settings gear in the header. */
  settingsPermission: string;
}

export const DEFAULT_APP_OPTIONS: AppOptions = {
  appName: 'app.name',
  languages: [
    { code: 'en', short: 'EN', name: 'English' },
    { code: 'km', short: 'KM', name: 'ខ្មែរ' },
  ],
  defaultLanguage: 'en',
  defaultLayoutMode: 'top',
  headerText: 'light',
  organizations: [
    { id: 'org-1', name: 'Org Name' },
    { id: 'org-2', name: 'Org Name 2' },
  ],
  bottomBarItemCount: 4,
  settingsPermission: 'settings.view',
};

export const APP_OPTIONS = new InjectionToken<AppOptions>('APP_OPTIONS', {
  providedIn: 'root',
  factory: () => DEFAULT_APP_OPTIONS,
});

/**
 * PrimeNG 22 verifies a PrimeUI license key at startup and shows a small
 * "Invalid PrimeUI License" badge when none is configured.
 * Paste your key here (or load it from your environment) to remove it.
 */
export const PRIMEUI_LICENSE_KEY = '';
