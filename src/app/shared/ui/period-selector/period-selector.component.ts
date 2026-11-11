import { ChangeDetectionStrategy, Component, computed, input, model } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslocoPipe } from '@jsverse/transloco';
import { Button } from 'primeng/button';
import { Select } from 'primeng/select';

/** Last four years, this year and next year. */
export function defaultYears(now = new Date()): number[] {
  const year = now.getFullYear();
  return Array.from({ length: 6 }, (_, i) => year - 4 + i);
}

/** Previous arrow, year dropdown, next arrow. `[(value)]` is the selected year. */
@Component({
  selector: 'app-period-selector',
  imports: [FormsModule, TranslocoPipe, Button, Select],
  templateUrl: './period-selector.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'inline-flex' },
})
export class PeriodSelectorComponent {
  readonly value = model(new Date().getFullYear());
  readonly years = input<number[]>(defaultYears());

  protected readonly index = computed(() => this.years().indexOf(this.value()));

  protected step(delta: number): void {
    const next = this.years()[this.index() + delta];
    if (next !== undefined) {
      this.value.set(next);
    }
  }
}
