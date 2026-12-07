import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  computed,
  effect,
  inject,
  input,
  resource,
  signal,
  untracked,
  viewChildren,
} from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { Button } from 'primeng/button';
import { NavGroup, NavSection } from '../compare/compare.model';
import { searchText } from '../compare/compare.utils';
import { CodeLinesComponent } from '../compare/ui/code-lines.component';
import { InlineTextComponent } from '../compare/ui/inline-text.component';
import { SectionNavComponent } from '../compare/ui/section-nav.component';
import { TechLogoComponent } from '../compare/ui/tech-logo.component';
import { INTERVIEW_LOADERS } from './data';
import { InterviewKey } from './interview.menu';
import { InterviewQuestion, Level } from './interview.model';

type LevelFilter = Level | 'all';

/**
 * One interview topic: sections of questions with model answers, a
 * searchable section menu, a level filter and a practice mode that hides
 * answers until revealed. The topic key comes from the route's `data.topic`.
 */
@Component({
  selector: 'app-interview-page',
  imports: [
    TranslocoPipe,
    Button,
    CodeLinesComponent,
    InlineTextComponent,
    SectionNavComponent,
    TechLogoComponent,
  ],
  templateUrl: './interview-page.component.html',
  styleUrl: './interview-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class InterviewPageComponent {
  readonly topic = input.required<string>();

  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);
  private readonly sectionEls = viewChildren<ElementRef<HTMLElement>>('section');

  protected readonly data = resource({
    params: () => this.topic() as InterviewKey,
    loader: ({ params }) => INTERVIEW_LOADERS[params](),
  });

  protected readonly levels: LevelFilter[] = ['all', 'junior', 'mid', 'senior'];
  protected readonly level = signal<LevelFilter>('all');
  protected readonly practice = signal(false);
  /** Questions revealed in practice mode, as "sectionId:index". */
  protected readonly revealed = signal<ReadonlySet<string>>(new Set());

  protected readonly questionCount = computed(
    () => this.data.value()?.sections.reduce((sum, s) => sum + s.questions.length, 0) ?? 0,
  );
  protected readonly levelCounts = computed(() => {
    const counts: Record<LevelFilter, number> = { all: 0, junior: 0, mid: 0, senior: 0 };
    for (const section of this.data.value()?.sections ?? []) {
      for (const question of section.questions) {
        counts.all++;
        counts[question.level]++;
      }
    }
    return counts;
  });

  // ---- Search and filter ----
  protected readonly query = signal('');
  private readonly terms = computed(() =>
    this.query().trim().toLowerCase().split(/\s+/).filter(Boolean),
  );
  protected readonly searching = computed(() => this.terms().length > 0);

  protected readonly sections = computed<NavSection[]>(() =>
    (this.data.value()?.sections ?? []).map((section) => ({
      id: section.id,
      short: section.short,
      group: 'interview.sections',
      units: section.questions.map((q) =>
        searchText(q.q, q.a, q.remember, ...(q.points ?? []), q.code?.code ?? ''),
      ),
    })),
  );

  private readonly matches = computed(() => {
    const terms = this.terms();
    const level = this.level();
    const levelsById = new Map(
      (this.data.value()?.sections ?? []).map((s) => [s.id, s.questions.map((q) => q.level)]),
    );
    return new Map(
      this.sections().map((section) => [
        section.id,
        section.units.map(
          (text, i) =>
            (level === 'all' || levelsById.get(section.id)?.[i] === level) &&
            terms.every((term) => text.includes(term)),
        ),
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
  protected readonly navGroups = computed<NavGroup[]>(() => [
    { label: 'interview.sections', sections: this.sections() },
  ]);

  // ---- Section tracking ----
  protected readonly activeId = signal('');

  constructor() {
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

    // A new topic starts at the top, unfiltered.
    effect(() => {
      this.topic();
      untracked(() => {
        this.query.set('');
        this.level.set('all');
        this.revealed.set(new Set());
        this.host.nativeElement.querySelector('.main')?.scrollTo?.({ top: 0 });
        this.host.nativeElement.closest('.shell-content')?.scrollTo?.({ top: 0 });
      });
    });

    // Point the menu at the first section with results.
    effect(() => {
      const first = this.sections().find((s) => (this.counts().get(s.id) ?? 0) > 0);
      if (first && (this.searching() || this.level() !== 'all' || !this.activeId())) {
        untracked(() => this.activeId.set(first.id));
      }
    });
  }

  protected isVisible(sectionId: string, index: number): boolean {
    return this.matches().get(sectionId)?.[index] ?? true;
  }

  protected hasHits(sectionId: string): boolean {
    return (this.counts().get(sectionId) ?? 0) > 0;
  }

  protected showAnswer(sectionId: string, index: number): boolean {
    return !this.practice() || this.revealed().has(`${sectionId}:${index}`);
  }

  protected reveal(sectionId: string, index: number): void {
    this.revealed.update((set) => new Set(set).add(`${sectionId}:${index}`));
  }

  protected togglePractice(): void {
    this.practice.update((on) => !on);
    this.revealed.set(new Set());
  }

  protected scrollTo(id: string): void {
    this.host.nativeElement
      .querySelector<HTMLElement>(`#${CSS.escape(id)}`)
      ?.scrollIntoView({ block: 'start' });
  }

  protected clearFilters(): void {
    this.query.set('');
    this.level.set('all');
  }

  /** Running question number across the whole topic, from 1. */
  protected number(sectionIndex: number, questionIndex: number): number {
    const sections = this.data.value()?.sections ?? [];
    let n = questionIndex + 1;
    for (let i = 0; i < sectionIndex; i++) n += sections[i].questions.length;
    return n;
  }

  protected trackQuestion(_: number, question: InterviewQuestion): string {
    return question.q;
  }
}
