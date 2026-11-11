import { ChangeDetectionStrategy, Component, input, model, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslocoPipe } from '@jsverse/transloco';
import { Button } from 'primeng/button';
import { Select } from 'primeng/select';
import { Tooltip } from 'primeng/tooltip';
import {
  PeriodSelectorComponent,
  defaultYears,
} from '../period-selector/period-selector.component';

export interface ToolbarOption {
  /** Translation key. */
  label: string;
  value: string;
}

/**
 * Page toolbar card: period selector, filter and refresh on the left,
 * projected [actions] on the right. Outputs: periodChange, filterChange, refresh.
 */
@Component({
  selector: 'app-page-toolbar',
  imports: [FormsModule, TranslocoPipe, Button, Select, Tooltip, PeriodSelectorComponent],
  templateUrl: './page-toolbar.component.html',
  styleUrl: './page-toolbar.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PageToolbarComponent {
  readonly showPeriod = input(true);
  readonly showFilter = input(true);
  readonly showRefresh = input(true);

  /** Selected year. Emits `periodChange`. */
  readonly period = model(new Date().getFullYear());
  readonly years = input<number[]>(defaultYears());

  readonly filterOptions = input<ToolbarOption[]>([]);
  /** Selected filter value. Emits `filterChange`. */
  readonly filter = model<string | null>(null);
  /** Translation key for the filter placeholder. */
  readonly filterPlaceholder = input('toolbar.filter');

  /** Shows a spinner on the refresh button. */
  readonly refreshing = input(false);
  readonly refresh = output<void>();
}
