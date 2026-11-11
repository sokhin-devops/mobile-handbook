import { DEFAULT_PRIMARY } from '../config/theme.config';
import { DARK_TEXT, LIGHT_TEXT, contrastRatio } from '../utils/color.utils';
import { themeVariables } from './theme.service';

describe('themeVariables', () => {
  it('puts the chosen colour at --color-primary', () => {
    expect(themeVariables('#2563eb', false)['--color-primary']).toBe('#2563eb');
  });

  it('follows the headerText option', () => {
    expect(themeVariables(DEFAULT_PRIMARY, false, 'light')['--color-header-text']).toBe(LIGHT_TEXT);
    expect(themeVariables(DEFAULT_PRIMARY, false, 'dark')['--color-header-text']).toBe(DARK_TEXT);
    // Auto: white is too faint on the default light green, so dark text wins.
    expect(themeVariables(DEFAULT_PRIMARY, false, 'auto')['--color-header-text']).toBe(DARK_TEXT);
    expect(themeVariables('#1d4ed8', false, 'auto')['--color-header-text']).toBe(LIGHT_TEXT);
  });

  it('keeps --color-primary-strong readable on the soft primary background', () => {
    for (const dark of [false, true]) {
      const vars = themeVariables(DEFAULT_PRIMARY, dark);
      expect(
        contrastRatio(vars['--color-primary-strong'] ?? '', vars['--color-primary-50'] ?? ''),
      ).toBeGreaterThanOrEqual(4.5);
    }
  });
});
