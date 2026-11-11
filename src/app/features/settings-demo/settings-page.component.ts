import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { MessageService } from 'primeng/api';
import { Button } from 'primeng/button';
import { APP_OPTIONS } from '../../core/config/app-options.config';
import { LanguageService } from '../../core/services/language.service';
import { SettingsLayoutComponent } from '../../layout/settings-layout/settings-layout.component';
import { ConfirmDeleteService } from '../../shared/ui/confirm-delete/confirm-delete.service';

/**
 * Routed at /settings: the reusable settings layout plus the demo's danger
 * action, projected into its [footerAction] slot.
 */
@Component({
  selector: 'app-settings-page',
  imports: [TranslocoPipe, Button, SettingsLayoutComponent],
  template: `
    <app-settings-layout>
      <p-button
        footerAction
        [label]="'setting.leave' | transloco"
        icon="pi pi-sign-out"
        severity="danger"
        [outlined]="true"
        [fluid]="true"
        (onClick)="leave()"
      />
    </app-settings-layout>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  // The table fills the remaining height; only its body scrolls.
  host: { class: 'app-page-fill' },
})
export default class SettingsPageComponent {
  private readonly confirm = inject(ConfirmDeleteService);
  private readonly messages = inject(MessageService);
  private readonly language = inject(LanguageService);
  private readonly organization = inject(APP_OPTIONS).organizations[0]?.name ?? '';

  protected async leave(): Promise<void> {
    const confirmed = await this.confirm.ask({
      header: 'setting.leaveHeader',
      message: 'setting.leaveMessage',
      acceptLabel: 'setting.leave',
      icon: 'pi pi-sign-out',
      params: { name: this.organization },
    });
    if (confirmed) {
      this.messages.add({
        severity: 'warn',
        summary: this.language.t('setting.leave'),
        detail: this.language.t('setting.leaveDone', { name: this.organization }),
      });
    }
  }
}
