import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { inlineSegments } from '../compare.utils';

/**
 * Renders text whose `backtick` parts are inline code, inside any host element:
 * `<p [appInline]="text"></p>`.
 */
@Component({
  selector: '[appInline]',
  template: `@for (segment of segments(); track $index) {
    @if (segment.code) {
      <code class="ic">{{ segment.text }}</code>
    } @else {
      {{ segment.text }}
    }
  }`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InlineTextComponent {
  readonly appInline = input.required<string>();
  protected readonly segments = computed(() => inlineSegments(this.appInline()));
}
