import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  linkedSignal,
  signal,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslocoPipe } from '@jsverse/transloco';
import { ColorPicker } from 'primeng/colorpicker';
import { InputText } from 'primeng/inputtext';
import { THEME_PRESETS } from '../../core/config/theme.config';
import { LayoutMode } from '../../core/models/layout.model';
import { LayoutService } from '../../core/services/layout.service';
import { ThemeService } from '../../core/services/theme.service';
import { normalizeHex, pickOnColor } from '../../core/utils/color.utils';

let nextCustomizerId = 0;

interface LayoutModeOption {
  value: LayoutMode;
  label: string;
  icon: string;
}

/** Popover content: preset swatches, colour picker, hex input, dark mode, layout mode, reset. */
@Component({
  selector: 'app-theme-customizer',
  imports: [FormsModule, TranslocoPipe, ColorPicker, InputText],
  templateUrl: './theme-customizer.component.html',
  styleUrl: './theme-customizer.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ThemeCustomizerComponent {
  /** Prefix for element ids, unique per instance (the popover and a settings page can both show it). */
  protected readonly uid = `theme-customizer-${nextCustomizerId++}`;
  protected readonly theme = inject(ThemeService);
  protected readonly layout = inject(LayoutService);

  protected readonly presets = THEME_PRESETS.map((preset) => ({
    ...preset,
    hex: normalizeHex(preset.hex) ?? preset.hex,
    checkColor: pickOnColor(preset.hex),
  }));

  protected readonly layoutModes: LayoutModeOption[] = [
    { value: 'top', label: 'theme.layoutTop', icon: 'pi pi-window-maximize' },
    { value: 'side', label: 'theme.layoutSide', icon: 'pi pi-align-left' },
  ];

  protected readonly modes = [
    { dark: false, icon: 'pi pi-sun', label: 'drawer.light' },
    { dark: true, icon: 'pi pi-moon', label: 'drawer.dark' },
  ];

  /** The custom colour picker is tucked away until asked for. */
  protected readonly customOpen = signal(false);

  /** What the user typed; follows the applied colour until they type something else. */
  protected readonly hexDraft = linkedSignal(() => this.theme.primaryColor());
  protected readonly hexInvalid = computed(() => normalizeHex(this.hexDraft()) === null);

  protected onHexInput(value: string): void {
    this.hexDraft.set(value);
    this.theme.setPrimary(value);
  }

  protected onPickerChange(value: string | null): void {
    if (value) {
      this.theme.setPrimary(value);
    }
  }

  /** Switches the theme with the circle reveal starting at the switch itself. */
  protected onDarkModeChange(dark: boolean, event: MouseEvent): void {
    const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
    this.theme.setDarkMode(dark, { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 });
  }
}
