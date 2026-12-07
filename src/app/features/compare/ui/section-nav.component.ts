import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  input,
  model,
  output,
  viewChild,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslocoPipe } from '@jsverse/transloco';
import { Select } from 'primeng/select';
import { NavGroup } from '../compare.model';

/**
 * Search box plus the list of sections, grouped. Wide screens show the list;
 * narrow screens show a sticky bar with a PrimeNG jump menu instead.
 * `/` anywhere focuses the search box; Escape in it clears the search.
 */
@Component({
  selector: 'app-section-nav',
  imports: [TranslocoPipe, FormsModule, Select],
  templateUrl: './section-nav.component.html',
  styleUrl: './section-nav.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { role: 'search', '(document:keydown)': 'onKeydown($event)' },
})
export class SectionNavComponent {
  readonly groups = input.required<NavGroup[]>();
  /** Matching items per section id. */
  readonly counts = input.required<ReadonlyMap<string, number>>();
  readonly activeId = input.required<string>();
  readonly totalHits = input.required<number>();
  readonly query = model.required<string>();
  /** A section was picked. */
  readonly navigate = output<string>();

  private readonly searchInput = viewChild.required<ElementRef<HTMLInputElement>>('search');

  protected readonly searching = computed(() => this.query().trim().length > 0);

  /** Grouped options for the narrow-screen jump menu. Group labels are i18n keys. */
  protected readonly jumpOptions = computed(() =>
    this.groups().map((group) => ({
      label: group.label,
      items: group.sections.map((section) => ({
        label: section.short,
        value: section.id,
        disabled: !this.hasHits(section.id),
      })),
    })),
  );

  protected hasHits(id: string): boolean {
    return (this.counts().get(id) ?? 0) > 0;
  }

  focusSearch(): void {
    this.searchInput().nativeElement.focus();
  }

  protected onKeydown(event: KeyboardEvent): void {
    const target = event.target as HTMLElement | null;
    const typing =
      target !== null &&
      (/^(INPUT|SELECT|TEXTAREA)$/.test(target.tagName) || target.isContentEditable);
    if (event.key === '/' && !typing) {
      event.preventDefault();
      this.focusSearch();
    }
  }
}
