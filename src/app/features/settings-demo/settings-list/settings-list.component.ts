import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslocoPipe } from '@jsverse/transloco';
import { MessageService } from 'primeng/api';
import { Button } from 'primeng/button';
import { IconField } from 'primeng/iconfield';
import { InputIcon } from 'primeng/inputicon';
import { InputText } from 'primeng/inputtext';
import { Tag } from 'primeng/tag';
import { LanguageService } from '../../../core/services/language.service';
import {
  DataTableComponent,
  TableColumn,
} from '../../../shared/ui/data-table/data-table.component';
import { EmptyStateComponent } from '../../../shared/ui/empty-state/empty-state.component';
import { DemoMember, RecordStatus, statusSeverity } from '../../demo-data';

/** Settings content area: title, search box, refresh, table (or empty state). Demo only. */
@Component({
  selector: 'app-settings-list',
  imports: [
    FormsModule,
    TranslocoPipe,
    Button,
    IconField,
    InputIcon,
    InputText,
    Tag,
    DataTableComponent,
    EmptyStateComponent,
  ],
  templateUrl: './settings-list.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  // The table fills the remaining height; only its body scrolls.
  host: { class: 'app-page-fill' },
})
export class SettingsListComponent {
  /** Translation keys. */
  readonly title = input.required<string>();
  readonly description = input<string>();
  readonly rows = input.required<DemoMember[]>();

  private readonly messages = inject(MessageService);
  private readonly language = inject(LanguageService);

  protected readonly query = signal('');
  protected readonly loading = signal(false);
  protected readonly filtered = computed(() => {
    const query = this.query().trim().toLowerCase();
    return query
      ? this.rows().filter(
          (row) =>
            row.name.toLowerCase().includes(query) || row.email.toLowerCase().includes(query),
        )
      : this.rows();
  });

  protected readonly columns: TableColumn<DemoMember>[] = [
    { field: 'name', header: 'list.name', sortable: true },
    { field: 'email', header: 'list.contact' },
    { field: 'role', header: 'setting.role', sortable: true, width: '9rem' },
    { field: 'status', header: 'list.status', width: '8rem' },
  ];

  protected readonly statusSeverity = (status: RecordStatus) => statusSeverity(status);

  protected refresh(): void {
    this.loading.set(true);
    setTimeout(() => this.loading.set(false), 600);
  }

  protected invite(): void {
    this.messages.add({
      severity: 'success',
      summary: this.language.t('setting.invite'),
      detail: this.language.t('setting.inviteSent'),
    });
  }
}
