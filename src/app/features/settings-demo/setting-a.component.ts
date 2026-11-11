import { ChangeDetectionStrategy, Component } from '@angular/core';
import { createMembers } from '../demo-data';
import { SettingsListComponent } from './settings-list/settings-list.component';

@Component({
  selector: 'app-setting-a',
  imports: [SettingsListComponent],
  template: `<app-settings-list title="setting.a" description="setting.aText" [rows]="rows" />`,
  changeDetection: ChangeDetectionStrategy.OnPush,
  // The table fills the remaining height; only its body scrolls.
  host: { class: 'app-page-fill' },
})
export default class SettingAComponent {
  protected readonly rows = createMembers(8);
}
