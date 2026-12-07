import { TestBed } from '@angular/core/testing';
import { TranslocoTestingModule } from '@jsverse/transloco';
import ComparePageComponent from './compare-page.component';
import { COMPARISONS } from './data/comparisons.data';

async function render(key: string) {
  const fixture = TestBed.createComponent(ComparePageComponent);
  fixture.componentRef.setInput('comparison', key);
  await fixture.whenStable();
  return { fixture, element: fixture.nativeElement as HTMLElement };
}

const visible = (root: HTMLElement, selector: string) =>
  [...root.querySelectorAll<HTMLElement>(selector)].filter((el) => !el.closest('[hidden]'));

describe('ComparePageComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        ComparePageComponent,
        TranslocoTestingModule.forRoot({
          langs: { en: {} },
          translocoConfig: { availableLangs: ['en'], defaultLang: 'en' },
        }),
      ],
    }).compileComponents();
  });

  it.each(COMPARISONS.map((c) => c.key))('renders %s', async (key) => {
    const { element } = await render(key);
    const data = COMPARISONS.find((c) => c.key === key);

    expect(element.querySelector('.hero-title')?.textContent).toBe(data?.hero.title);
    expect(element.querySelectorAll('.tip')).toHaveLength(6);
    expect(element.querySelectorAll('.pick')).toHaveLength(2);
    // Every section has a menu entry.
    expect(element.querySelectorAll('.toc-link')).toHaveLength(
      element.querySelectorAll('section.sec').length,
    );
    // Code is highlighted and inline code is marked up.
    expect(element.querySelector('pre.code .ln.hit .n')).not.toBeNull();
    expect(element.querySelector('.phrase-row .t-k, .phrase-row .t-s')).not.toBeNull();
  });

  it('filters rows and sections while searching, and shows the empty state', async () => {
    const { fixture, element } = await render('native-kotlin');
    const input = element.querySelector<HTMLInputElement>('input[type=search]');
    if (!input) throw new Error('search box missing');
    const allRows = visible(element, '.phrase-row').length;

    input.value = 'LaunchedEffect';
    input.dispatchEvent(new Event('input'));
    await fixture.whenStable();

    const rows = visible(element, '.phrase-row, .glance-row, .tip, .pick');
    expect(rows.length).toBeGreaterThan(0);
    expect(rows.length).toBeLessThan(allRows);
    expect(rows.every((row) => row.textContent?.toLowerCase().includes('launchedeffect'))).toBe(
      true,
    );
    expect(element.querySelector('.part')?.hasAttribute('hidden')).toBe(true);

    input.value = 'zzzz-no-match';
    input.dispatchEvent(new Event('input'));
    await fixture.whenStable();

    expect(visible(element, 'section.sec')).toHaveLength(0);
    expect(element.querySelector('.no-results')).not.toBeNull();
  });
});
