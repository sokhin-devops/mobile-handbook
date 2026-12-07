import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  effect,
  inject,
  input,
  signal,
  untracked,
  viewChild,
  viewChildren,
} from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { Button } from 'primeng/button';
import { NavGroup, NavSection } from './compare.model';
import { parseGlance, parsePhrasebook, searchText } from './compare.utils';
import { COMPARISONS, FOOTER_NOTE } from './data/comparisons.data';
import { CodeLinesComponent } from './ui/code-lines.component';
import { CompareHeroComponent } from './ui/compare-hero.component';
import { InlineTextComponent } from './ui/inline-text.component';
import { SectionNavComponent } from './ui/section-nav.component';
import { TechLogoComponent } from './ui/tech-logo.component';

/**
 * One comparison: hero figure, overview (at a glance, which to choose,
 * pitfalls) and the phrasebook, with a searchable section menu beside it.
 * The comparison key comes from the route's `data.comparison`.
 */
@Component({
  selector: 'app-compare-page',
  imports: [
    TranslocoPipe,
    Button,
    CodeLinesComponent,
    CompareHeroComponent,
    InlineTextComponent,
    SectionNavComponent,
    TechLogoComponent,
  ],
  templateUrl: './compare-page.component.html',
  styleUrl: './compare-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class ComparePageComponent {
  readonly comparison = input.required<string>();

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly nav = viewChild.required(SectionNavComponent);
  private readonly main = viewChild.required<ElementRef<HTMLElement>>('main');
  private readonly sectionEls = viewChildren<ElementRef<HTMLElement>>('section');

  protected readonly footer = FOOTER_NOTE;
  protected readonly data = computed(
    () => COMPARISONS.find((item) => item.key === this.comparison()) ?? COMPARISONS[0],
  );
  protected readonly glance = computed(() => parseGlance(this.data().glance));
  protected readonly phrasebook = computed(() =>
    parsePhrasebook(this.data().phrasebook, this.data().tag),
  );
  protected readonly exampleCount = computed(() =>
    this.phrasebook().reduce((total, section) => total + section.rows.length, 0),
  );

  // ---- Search ----
  protected readonly query = signal('');
  private readonly terms = computed(() =>
    this.query().trim().toLowerCase().split(/\s+/).filter(Boolean),
  );
  /** Common topics offered when a search finds nothing. */
  protected readonly suggestions = ['state', 'list', 'navigation', 'animation', 'theme'];
  protected readonly searching = computed(() => this.terms().length > 0);

  /** Every section in page order, with the search text of each item. */
  protected readonly sections = computed<NavSection[]>(() => {
    const { overview } = this.data();
    return [
      {
        id: 'at-a-glance',
        short: 'At a glance',
        group: 'docs.overview',
        units: this.glance().map((row) => searchText(row.label, row.left, row.right)),
      },
      {
        id: 'which-to-choose',
        short: 'Which to choose',
        group: 'docs.overview',
        units: overview.choose.picks.map((pick) => searchText(pick.title, ...pick.items)),
      },
      {
        id: 'pitfalls',
        short: 'Pitfalls',
        group: 'docs.overview',
        units: overview.pitfalls.tips.map((tip) => searchText(tip.title, tip.text, tip.code)),
      },
      ...this.phrasebook().map((section) => ({
        id: section.id,
        short: section.short,
        group: 'docs.phrasebook',
        units: section.rows.map((row) => searchText(row.left.text, row.right.text, row.note)),
      })),
    ];
  });

  /** Which items match, per section id. */
  protected readonly matches = computed(() => {
    const terms = this.terms();
    return new Map(
      this.sections().map((section) => [
        section.id,
        section.units.map((text) => terms.every((term) => text.includes(term))),
      ]),
    );
  });
  protected readonly counts = computed(
    () =>
      new Map([...this.matches()].map(([id, hits]) => [id, hits.filter(Boolean).length] as const)),
  );
  protected readonly totalHits = computed(() =>
    [...this.counts().values()].reduce((sum, count) => sum + count, 0),
  );
  protected readonly navGroups = computed<NavGroup[]>(() => {
    const groups: NavGroup[] = [];
    for (const section of this.sections()) {
      const last = groups[groups.length - 1];
      if (last?.label === section.group) {
        last.sections.push(section);
      } else {
        groups.push({ label: section.group, sections: [section] });
      }
    }
    return groups;
  });

  // ---- Section tracking ----
  protected readonly activeId = signal('at-a-glance');

  constructor() {
    // Highlight the section near the top of the screen.
    effect((onCleanup) => {
      const elements = this.sectionEls().map((ref) => ref.nativeElement);
      if (typeof IntersectionObserver === 'undefined' || elements.length === 0) return;
      const observer = new IntersectionObserver(
        (entries) =>
          entries.forEach((entry) => entry.isIntersecting && this.activeId.set(entry.target.id)),
        { rootMargin: '-15% 0px -75% 0px' },
      );
      elements.forEach((element) => observer.observe(element));
      onCleanup(() => observer.disconnect());
    });

    // A new comparison starts at the top.
    effect(() => {
      this.comparison();
      untracked(() => {
        this.activeId.set('at-a-glance');
        this.scroller()?.scrollTo({ top: 0 });
        this.main().nativeElement.scrollTo?.({ top: 0 });
      });
    });

    // While searching, point the menu at the first section with results.
    effect(() => {
      if (!this.searching()) return;
      const first = this.sections().find((section) => (this.counts().get(section.id) ?? 0) > 0);
      if (first) untracked(() => this.activeId.set(first.id));
    });
  }

  protected isVisible(sectionId: string, index: number): boolean {
    return this.matches().get(sectionId)?.[index] ?? true;
  }

  protected hasHits(sectionId: string): boolean {
    return (this.counts().get(sectionId) ?? 0) > 0;
  }

  protected scrollTo(id: string): void {
    this.host.nativeElement
      .querySelector<HTMLElement>(`#${CSS.escape(id)}`)
      ?.scrollIntoView({ block: 'start' });
  }

  protected toTop(): void {
    this.main().nativeElement.scrollTo?.({ top: 0, behavior: 'smooth' });
    this.scroller()?.scrollTo({ top: 0, behavior: 'smooth' });
  }

  protected clearSearch(): void {
    this.query.set('');
    this.nav().focusSearch();
  }

  /** The shell's scrolling content area. */
  private scroller(): HTMLElement | null {
    return this.host.nativeElement.closest('.shell-content');
  }
}
