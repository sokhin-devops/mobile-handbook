import { NgTemplateOutlet } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  TemplateRef,
  computed,
  contentChild,
  inject,
  input,
  model,
} from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { TableModule } from 'primeng/table';
import { LayoutService } from '../../../core/services/layout.service';
import { EmptyStateComponent } from '../empty-state/empty-state.component';
import { LoaderComponent } from '../loader/loader.component';

let nextTableId = 0;

export interface TableColumn<T> {
  field: Extract<keyof T, string>;
  /** Translation key. */
  header: string;
  sortable?: boolean;
  width?: string;
  align?: 'start' | 'end';
}

/** Context of the optional `<ng-template #cell let-row let-column="column" let-value="value">`. */
export interface DataTableCellContext<T> {
  $implicit: T;
  column: TableColumn<T>;
  value: T[keyof T];
}

/** Context of the optional `<ng-template #rowActions let-row>`. */
export interface DataTableRowContext<T> {
  $implicit: T;
}

/**
 * p-table wrapper with a light header row, optional row checkboxes, an action
 * column, sorting, an empty state and the app loader while `loading` is true.
 *
 * Slots: `<ng-template #rowActions let-row>`, `<ng-template #cell ...>` for custom
 * cells, and `[empty]` to replace the default empty state.
 *
 * With `[fill]="true"` the table grows to fill its flex parent: the header row
 * stays visible, only the body scrolls, and the paginator stays at the bottom.
 * Below `md` the table keeps its natural height and the page scrolls instead.
 */
@Component({
  selector: 'app-data-table',
  imports: [NgTemplateOutlet, TranslocoPipe, TableModule, EmptyStateComponent, LoaderComponent],
  templateUrl: './data-table.component.html',
  styleUrl: './data-table.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { '[class.is-fill]': 'fillHeight()' },
})
export class DataTableComponent<T extends object> {
  protected readonly uid = `app-data-table-${nextTableId++}`;

  readonly columns = input.required<TableColumn<T>[]>();
  readonly rows = input.required<T[]>();
  readonly selectable = input(false);
  readonly loading = input(false);
  readonly dataKey = input('id');
  readonly pageSize = input(25);
  readonly pageSizeOptions = input<number[]>([25, 50, 100]);
  /** Fill the parent's remaining height and scroll only the body. */
  readonly fill = input(false);
  /** Accessible name for the table (already translated). */
  readonly label = input<string>();
  /** Selected rows. Emits `selectionChange`. */
  readonly selection = model<T[]>([]);

  private readonly layout = inject(LayoutService);
  protected readonly fillHeight = computed(() => this.fill() && !this.layout.isMobile());

  protected readonly cellTemplate = contentChild<TemplateRef<DataTableCellContext<T>>>('cell');
  protected readonly rowActionsTemplate =
    contentChild<TemplateRef<DataTableRowContext<T>>>('rowActions');

  protected readonly colspan = computed(
    () => this.columns().length + (this.selectable() ? 1 : 0) + (this.rowActionsTemplate() ? 1 : 0),
  );

  protected cellContext(row: T, column: TableColumn<T>): DataTableCellContext<T> {
    return { $implicit: row, column, value: row[column.field] };
  }

  protected onSelectionChange(rows: T[] | null): void {
    this.selection.set(rows ?? []);
  }
}
