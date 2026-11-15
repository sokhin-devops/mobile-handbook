import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TranslocoTestingModule } from '@jsverse/transloco';
import { EmptyStateComponent } from '../empty-state/empty-state.component';
import { DataTableComponent, TableColumn } from './data-table.component';

interface Row {
  id: number;
  name: string;
}

@Component({
  imports: [DataTableComponent],
  template: `<app-data-table [columns]="columns" [rows]="rows()" [loading]="loading()" />`,
})
class DefaultEmptyHost {
  readonly columns: TableColumn<Row>[] = [{ field: 'name', header: 'list.name' }];
  readonly rows = signal<Row[]>([]);
  readonly loading = signal(false);
}

@Component({
  imports: [DataTableComponent, EmptyStateComponent],
  template: `
    <app-data-table [columns]="columns" [rows]="[]">
      <app-empty-state empty title="Custom empty" />
    </app-data-table>
  `,
})
class ProjectedEmptyHost {
  readonly columns: TableColumn<Row>[] = [{ field: 'name', header: 'list.name' }];
}

const transloco = TranslocoTestingModule.forRoot({
  langs: { en: { table: { emptyTitle: 'No data yet' }, common: { loading: 'Loading…' } } },
  translocoConfig: { availableLangs: ['en'], defaultLang: 'en' },
  preloadLangs: true,
});

describe('DataTableComponent empty state', () => {
  let fixture: ComponentFixture<DefaultEmptyHost>;
  const element = () => fixture.nativeElement as HTMLElement;
  const emptyTitle = () =>
    element().querySelector('app-empty-state .empty-title')?.textContent?.trim();

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DefaultEmptyHost, transloco],
    }).compileComponents();
    fixture = TestBed.createComponent(DefaultEmptyHost);
    await fixture.whenStable();
  });

  it('shows the default empty state when there are no rows', () => {
    expect(emptyTitle()).toBe('No data yet');
  });

  it('hides the empty state when rows are present', async () => {
    fixture.componentInstance.rows.set([
      { id: 1, name: 'Record 1' },
      { id: 2, name: 'Record 2' },
    ]);
    await fixture.whenStable();

    expect(element().querySelector('app-empty-state')).toBeNull();
    expect(element().querySelectorAll('tbody tr')).toHaveLength(2);
    expect(element().textContent).toContain('Record 2');
  });

  it('does not show the empty state while loading', async () => {
    fixture.componentInstance.loading.set(true);
    await fixture.whenStable();

    expect(element().querySelector('app-empty-state')).toBeNull();
  });

  it('shows the app loader over the table while loading', async () => {
    expect(element().querySelector('app-loader')).toBeNull();

    fixture.componentInstance.loading.set(true);
    await fixture.whenStable();

    const loader = element().querySelector('.p-datatable-mask app-loader');
    expect(loader?.getAttribute('role')).toBe('status');
    expect(loader?.textContent?.trim()).toBe('Loading…');
  });

  it('renders projected [empty] content instead of the default', async () => {
    const projected = TestBed.createComponent(ProjectedEmptyHost);
    await projected.whenStable();
    const host = projected.nativeElement as HTMLElement;

    const titles = Array.from(host.querySelectorAll('app-empty-state .empty-title')).map((el) =>
      el.textContent?.trim(),
    );
    expect(titles).toEqual(['Custom empty']);
  });
});
