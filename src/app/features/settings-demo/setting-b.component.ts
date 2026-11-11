import { ChangeDetectionStrategy, Component } from '@angular/core';
import { DemoMember } from '../demo-data';
import { SettingsListComponent } from './settings-list/settings-list.component';

/** Shows the table empty state. */
@Component({
  selector: 'app-setting-b',
  imports: [SettingsListComponent],
  template: `<app-settings-list title="setting.b" description="setting.bText" [rows]="rows" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
  // The table fills the remaining height; only its body scrolls.
  host: { class: 'app-page-fill' },
})
export default class SettingBComponent {
  protected readonly rows: DemoMember[] = [];
}
