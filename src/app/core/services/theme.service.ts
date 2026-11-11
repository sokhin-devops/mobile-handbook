import { DOCUMENT, Injectable, computed, effect, inject, signal } from '@angular/core';
import { updatePreset } from '@primeuix/themes';
import { primarySemantic } from '../../../styles/_primeng-theme';
import { APP_OPTIONS } from '../config/app-options.config';
import { DEFAULT_PRIMARY } from '../config/theme.config';
import { HeaderTextMode } from '../models/layout.model';
import {
  DARK_TEXT,
  LIGHT_TEXT,
  buildPalette,
  mixColors,
  normalizeHex,
  pickOnColor,
  pickReadableShade,
} from '../utils/color.utils';
import { readStorage, writeStorage } from '../utils/storage.utils';

export const THEME_STORAGE_KEY = 'app.theme';

/** Saved theme. `vars` lets the inline script in index.html paint the right colours before Angular starts. */
export interface StoredTheme {
  primary: string;
  dark: boolean;
  vars: Record<string, string>;
}

const DARK_SURFACE = '#111827';

export function readStoredTheme(): { primary: string; dark: boolean } {
  const stored = readStorage<StoredTheme>(THEME_STORAGE_KEY);
  const primary = typeof stored.primary === 'string' ? normalizeHex(stored.primary) : null;
  return { primary: primary ?? DEFAULT_PRIMARY, dark: stored.dark === true };
}

/** The runtime values of the primary-* tokens from _tokens.scss. */
export function themeVariables(
  primary: string,
  dark: boolean,
  headerText: HeaderTextMode = 'auto',
): Record<string, string> {
  const palette = buildPalette(primary);
  const soft = dark ? mixColors(palette[400], DARK_SURFACE, 0.84) : palette[50];
  return {
    '--color-primary': palette[500],
    '--color-primary-600': palette[600],
    '--color-primary-50': soft,
    // Readable on both the surface and the soft primary background.
    '--color-primary-strong': dark
      ? pickReadableShade(palette, soft, [400, 300, 200, 100, 50])
      : pickReadableShade(palette, soft, [600, 700, 800, 900, 950]),
    '--color-on-primary': pickOnColor(palette[500]),
    '--color-header-text':
      headerText === 'light'
        ? LIGHT_TEXT
        : headerText === 'dark'
          ? DARK_TEXT
          : pickOnColor(palette[500]),
  };
}

@Injectable({ providedIn: 'root' })
export class ThemeService {
  private readonly document = inject(DOCUMENT);
  private readonly headerText = inject(APP_OPTIONS).headerText;
  private readonly initial = readStoredTheme();
  /** The primary colour the PrimeNG preset was last built with. */
  private appliedPrimary = this.initial.primary;

  readonly defaultPrimary = DEFAULT_PRIMARY;
  readonly primaryColor = signal(this.initial.primary);
  readonly darkMode = signal(this.initial.dark);
  readonly palette = computed(() => buildPalette(this.primaryColor()));

  constructor() {
    // Re-colour every PrimeNG component without a reload.
    effect(() => {
      const primary = this.primaryColor();
      if (primary === this.appliedPrimary) {
        return;
      }
      this.appliedPrimary = primary;
      updatePreset({ semantic: { primary: primarySemantic(primary) } });
    });

    // Re-colour the header, Tailwind utilities and SCSS, and persist the choice.
    effect(() => {
      const primary = this.primaryColor();
      const dark = this.darkMode();
      const vars = themeVariables(primary, dark, this.headerText);
      const root = this.document.documentElement;
      for (const [name, value] of Object.entries(vars)) {
        root.style.setProperty(name, value);
      }
      root.classList.toggle('app-dark', dark);
      writeStorage(THEME_STORAGE_KEY, { primary, dark, vars } satisfies StoredTheme);
    });
  }

  /** Applies a colour when it is a valid #RGB / #RRGGBB value. Returns false otherwise. */
  setPrimary(value: string): boolean {
    const hex = normalizeHex(value);
    if (hex) {
      this.primaryColor.set(hex);
    }
    return hex !== null;
  }

  setDarkMode(dark: boolean): void {
    this.darkMode.set(dark);
  }

  reset(): void {
    this.primaryColor.set(DEFAULT_PRIMARY);
  }
}
