import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslocoPipe } from '@jsverse/transloco';
import { SelectButton } from 'primeng/selectbutton';
import { LanguageService } from '../../core/services/language.service';
import { ThemeCustomizerComponent } from '../../layout/theme-customizer/theme-customizer.component';

/**
 * Preferences page: appearance (same customizer as the header popover) and
 * language. Collapsing the sidebar is done only with the header's menu button.
 */
@Component({
  selector: 'app-setting-c',
  imports: [FormsModule, TranslocoPipe, SelectButton, ThemeCustomizerComponent],
  templateUrl: './setting-c.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class SettingCComponent {
  protected readonly language = inject(LanguageService);
}
