import { DatePipe, DecimalPipe } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  linkedSignal,
  signal,
} from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { MenuItem as PrimeMenuItem, MessageService } from 'primeng/api';
import { Avatar } from 'primeng/avatar';
import { Button } from 'primeng/button';
import { SplitButton } from 'primeng/splitbutton';
import { Tag } from 'primeng/tag';
import { LanguageService } from '../../core/services/language.service';
import { LayoutService } from '../../core/services/layout.service';
import { PageMetaService } from '../../core/services/page-meta.service';
import { DetailPanelComponent } from '../../layout/detail-panel/detail-panel.component';
import { ConfirmDeleteService } from '../../shared/ui/confirm-delete/confirm-delete.service';
import { DataTableComponent, TableColumn } from '../../shared/ui/data-table/data-table.component';
import { EmptyStateComponent } from '../../shared/ui/empty-state/empty-state.component';
import {
  PageToolbarComponent,
  ToolbarOption,
} from '../../shared/ui/page-toolbar/page-toolbar.component';
import { defaultYears } from '../../shared/ui/period-selector/period-selector.component';
import { DemoRecord, RecordStatus, createRecords, statusSeverity } from '../demo-data';

type ExportFormat = 'csv' | 'xlsx' | 'pdf';

/**
 * Demo list page: detail panel + toolbar + data table + empty state.
 * Route data `variant: 'empty'` starts with no rows.
 */
@Component({
  selector: 'app-list-demo',
  imports: [
    DatePipe,
    DecimalPipe,
    TranslocoPipe,
    Avatar,
    Button,
    SplitButton,
    Tag,
    DetailPanelComponent,
    DataTableComponent,
    EmptyStateComponent,
    PageToolbarComponent,
  ],
  templateUrl: './list-demo.component.html',
  styleUrl: './list-demo.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  // The table fills the remaining height; only its body scrolls.
  host: { class: 'app-page-fill' },
})
export default class ListDemoComponent {
  /** Bound from route data (withComponentInputBinding). */
  readonly variant = input<'filled' | 'empty'>('filled');

  private readonly messages = inject(MessageService);
  private readonly confirm = inject(ConfirmDeleteService);
  private readonly language = inject(LanguageService);
  protected readonly page = inject(PageMetaService);
  protected readonly detailOpen = inject(LayoutService).detailOpen;

  protected readonly years = defaultYears();
  protected readonly period = signal(new Date().getFullYear());
  protected readonly status = signal<string | null>(null);
  protected readonly loading = signal(false);
  protected readonly selection = signal<DemoRecord[]>([]);

  private readonly records = linkedSignal(() =>
    this.variant() === 'empty' ? [] : createRecords(120, this.years.slice(-3)),
  );
  private nextId = 1000;

  protected readonly rows = computed(() =>
    this.records().filter(
      (record) =>
        record.date.startsWith(String(this.period())) &&
        (!this.status() || record.status === this.status()),
    ),
  );

  protected readonly showDetail = computed(() => this.page.meta().showDetail === true);

  protected readonly columns: TableColumn<DemoRecord>[] = [
    { field: 'code', header: 'list.code', sortable: true, width: '8rem' },
    { field: 'name', header: 'list.name', sortable: true },
    { field: 'contact', header: 'list.contact' },
    { field: 'status', header: 'list.status', sortable: true, width: '8rem' },
    { field: 'date', header: 'list.date', sortable: true, width: '9rem' },
    { field: 'amount', header: 'list.amount', sortable: true, width: '9rem', align: 'end' },
  ];

  protected readonly statusOptions: ToolbarOption[] = [
    { label: 'status.active', value: 'active' },
    { label: 'status.pending', value: 'pending' },
    { label: 'status.inactive', value: 'inactive' },
  ];

  protected readonly detailFields = [
    { label: 'detail.plan', value: 'Standard' },
    { label: 'detail.members', value: '12' },
    { label: 'detail.created', value: '2024-03-18' },
    { label: 'detail.region', value: 'Region A' },
  ];

  protected readonly downloadItems = computed<PrimeMenuItem[]>(() => [
    {
      label: this.language.t('list.exportCsv'),
      icon: 'pi pi-file',
      command: () => this.download('csv'),
    },
    {
      label: this.language.t('list.exportXlsx'),
      icon: 'pi pi-file-excel',
      command: () => this.download('xlsx'),
    },
    {
      label: this.language.t('list.exportPdf'),
      icon: 'pi pi-file-pdf',
      command: () => this.download('pdf'),
    },
  ]);

  protected readonly statusSeverity = (status: RecordStatus) => statusSeverity(status);

  protected refresh(): void {
    this.loading.set(true);
    setTimeout(() => this.loading.set(false), 600);
  }

  protected download(format: ExportFormat): void {
    this.messages.add({
      severity: 'info',
      summary: this.language.t('list.download'),
      detail: this.language.t('list.downloadStarted', { format: format.toUpperCase() }),
    });
  }

  protected addNew(): void {
    const id = this.nextId++;
    const record: DemoRecord = {
      id,
      code: `R-${id}`,
      name: `Record ${id}`,
      contact: `contact${id}@example.com`,
      status: 'pending',
      date: `${this.period()}-01-01`,
      amount: 0,
    };
    this.records.update((records) => [record, ...records]);
    this.messages.add({
      severity: 'success',
      summary: this.language.t('common.addNew'),
      detail: this.language.t('list.added', { name: record.name }),
    });
  }

  protected edit(record: DemoRecord): void {
    this.messages.add({
      severity: 'info',
      summary: this.language.t('common.edit'),
      detail: record.name,
    });
  }

  protected async deleteOne(record: DemoRecord): Promise<void> {
    await this.remove([record]);
  }

  protected async deleteSelected(): Promise<void> {
    await this.remove(this.selection());
  }

  private async remove(records: DemoRecord[]): Promise<void> {
    if (records.length === 0) {
      return;
    }
    const confirmed = await this.confirm.ask({
      message: 'confirm.deleteCount',
      params: { count: records.length },
    });
    if (!confirmed) {
      return;
    }
    const ids = new Set(records.map((record) => record.id));
    this.records.update((all) => all.filter((record) => !ids.has(record.id)));
    this.selection.update((selected) => selected.filter((record) => !ids.has(record.id)));
    this.messages.add({
      severity: 'success',
      summary: this.language.t('common.delete'),
      detail: this.language.t('list.deleted', { count: records.length }),
    });
  }
}
