import { TestBed } from '@angular/core/testing';
import { TranslocoTestingModule } from '@jsverse/transloco';
import InterviewPageComponent from './interview-page.component';

describe('InterviewPageComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        InterviewPageComponent,
        TranslocoTestingModule.forRoot({
          langs: { en: {} },
          translocoConfig: { availableLangs: ['en'], defaultLang: 'en' },
        }),
      ],
    }).compileComponents();
  });

  async function render() {
    const fixture = TestBed.createComponent(InterviewPageComponent);
    fixture.componentRef.setInput('topic', 'flutter');
    for (let i = 0; i < 5 && !fixture.nativeElement.querySelector('.qa'); i++) {
      await new Promise((resolve) => setTimeout(resolve, 20));
      await fixture.whenStable();
    }
    return { fixture, element: fixture.nativeElement as HTMLElement };
  }

  const visible = (root: HTMLElement) =>
    [...root.querySelectorAll<HTMLElement>('.qa')].filter((el) => !el.closest('[hidden]'));

  it('renders questions with answers and filters by level and practice mode', async () => {
    const { fixture, element } = await render();
    const all = visible(element).length;
    expect(all).toBeGreaterThan(40);
    expect(element.querySelector('.qa-answer')).not.toBeNull();

    const senior = element.querySelector<HTMLButtonElement>('.iv-levels .lv-senior');
    senior?.click();
    await fixture.whenStable();
    const seniorRows = visible(element);
    expect(seniorRows.length).toBeLessThan(all);
    expect(seniorRows.every((row) => row.querySelector('.lv-senior'))).toBe(true);

    element.querySelector<HTMLButtonElement>('.iv-practice')?.click();
    await fixture.whenStable();
    expect(element.querySelector('.qa-answer')).toBeNull();
    element.querySelector<HTMLButtonElement>('.qa-reveal')?.click();
    await fixture.whenStable();
    expect(element.querySelectorAll('.qa-answer')).toHaveLength(1);
  });
});
