import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { CodeLang, Token } from '../compare.model';
import { tokenizeLines } from '../compare.utils';

interface Line {
  tokens: Token[];
  mark?: number;
}

/**
 * Syntax-highlighted lines. Put it inside a `<pre>` or `<code>`; the host has
 * `display: contents`, so the lines style as direct children of that element.
 *
 * - `numbered`: a gutter with layer numbers (`marks`) and a tint on marked lines.
 * - `plain`: one wrapping line per row, with a hanging indent.
 */
@Component({
  selector: 'app-code-lines',
  template: `@for (line of lines(); track $index) {
      @if (numbered()) {
        <span class="ln" [class.hit]="line.mark"
          ><b>
            @if (line.mark) {
              <i class="n">{{ line.mark }}</i>
            }
          </b>
          <span
            ><ng-container *ngTemplateOutlet="tokens; context: { $implicit: line.tokens }" /></span
        ></span>
      } @else {
        <span class="l"
          ><ng-container *ngTemplateOutlet="tokens; context: { $implicit: line.tokens }"
        /></span>
      }
    }
    <ng-template #tokens let-tokens>
      @for (token of asTokens(tokens); track $index) {
        @if (token.kind) {
          <span [class]="'t-' + token.kind">{{ token.text }}</span>
        } @else {
          {{ token.text }}
        }
      }
    </ng-template>`,
  imports: [NgTemplateOutlet],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents' },
})
export class CodeLinesComponent {
  readonly code = input.required<string>();
  readonly lang = input.required<CodeLang>();
  readonly marks = input<Record<number, number>>();
  readonly numbered = input(false);

  protected readonly lines = computed<Line[]>(() =>
    tokenizeLines(this.code(), this.lang()).map((tokens, index) => ({
      // An empty line still needs a character, or the row collapses.
      tokens: tokens.length > 0 ? tokens : [{ text: ' ', kind: '' }],
      mark: this.marks()?.[index],
    })),
  );

  /** Types the template context variable. */
  protected asTokens(value: Token[]): Token[] {
    return value;
  }
}
