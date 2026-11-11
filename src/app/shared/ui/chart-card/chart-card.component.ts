import { ChangeDetectionStrategy, Component, input } from '@angular/core';

export interface ChartLegendItem {
  /** Already translated text. */
  label: string;
  color: string;
}

/** Card with a title, an optional legend and the chart projected as content. */
@Component({
  selector: 'app-chart-card',
  templateUrl: './chart-card.component.html',
  styleUrl: './chart-card.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChartCardComponent {
  /** Already translated text. */
  readonly title = input.required<string>();
  readonly legend = input<ChartLegendItem[]>([]);
}
