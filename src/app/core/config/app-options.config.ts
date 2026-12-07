import { InjectionToken } from '@angular/core';
import { HeaderTextMode, LanguageOption, LayoutMode } from '../models/layout.model';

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
  /** How many main menu items the mobile bottom bar shows before "More". */
  bottomBarItemCount: number;
}

export const DEFAULT_APP_OPTIONS: AppOptions = {
  appName: 'app.name',
  languages: [
    { code: 'en', short: 'EN', name: 'English' },
  ],
  defaultLanguage: 'en',
  defaultLayoutMode: 'top',
  headerText: 'light',
  bottomBarItemCount: 4,
};

export const APP_OPTIONS = new InjectionToken<AppOptions>('APP_OPTIONS', {
  providedIn: 'root',
  factory: () => DEFAULT_APP_OPTIONS,
});
