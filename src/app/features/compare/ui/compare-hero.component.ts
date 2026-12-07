import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Comparison } from '../compare.model';
import { CodeLinesComponent } from './code-lines.component';
import { InlineTextComponent } from './inline-text.component';
import { TechLogoComponent } from './tech-logo.component';

/** Title, lede, legend and the figure: the same small UI built in both technologies. */
@Component({
  selector: 'app-compare-hero',
  imports: [CodeLinesComponent, InlineTextComponent, TechLogoComponent],
  templateUrl: './compare-hero.component.html',
  styleUrl: './compare-hero.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { class: 'app-card compare-rise' },
})
export class CompareHeroComponent {
  readonly data = input.required<Comparison>();
  readonly glanceCount = input.required<number>();
  readonly exampleCount = input.required<number>();
}
