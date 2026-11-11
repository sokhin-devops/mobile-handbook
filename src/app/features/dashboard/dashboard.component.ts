import {
  ChangeDetectionStrategy,
  Component,
  DOCUMENT,
  computed,
  inject,
  signal,
} from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { ChartData, ChartOptions } from 'chart.js';
import { UIChart } from 'primeng/chart';
import { LanguageService } from '../../core/services/language.service';
import { ThemeService } from '../../core/services/theme.service';
import {
  ChartCardComponent,
  ChartLegendItem,
} from '../../shared/ui/chart-card/chart-card.component';
import { PeriodSelectorComponent } from '../../shared/ui/period-selector/period-selector.component';
import { StatCardComponent, StatTone } from '../../shared/ui/stat-card/stat-card.component';
import { seededRandom } from '../demo-data';

interface StatDefinition {
  label: string;
  icon: string;
  tone: StatTone;
  max: number;
  format?: 'money';
}

interface GettingStartedStep {
  title: string;
  description: string;
  icon: string;
  route: string;
  action: string;
  done: boolean;
}

const STATS: StatDefinition[] = [
  { label: 'dashboard.statA', icon: 'pi pi-wallet', tone: 'peach', max: 90000, format: 'money' },
  { label: 'dashboard.statB', icon: 'pi pi-shopping-cart', tone: 'teal', max: 1200 },
  { label: 'dashboard.statC', icon: 'pi pi-users', tone: 'lavender', max: 800 },
  { label: 'dashboard.statD', icon: 'pi pi-box', tone: 'sky', max: 400 },
  { label: 'dashboard.statE', icon: 'pi pi-chart-line', tone: 'mint', max: 60000, format: 'money' },
  { label: 'dashboard.statF', icon: 'pi pi-receipt', tone: 'pink', max: 300 },
];

/** Demo dashboard built only from shared components. Data is generated from the selected year. */
@Component({
  selector: 'app-dashboard',
  imports: [
    RouterLink,
    TranslocoPipe,
    UIChart,
    ChartCardComponent,
    PeriodSelectorComponent,
    StatCardComponent,
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class DashboardComponent {
  private readonly theme = inject(ThemeService);
  private readonly language = inject(LanguageService);

  protected readonly period = signal(new Date().getFullYear());
  protected readonly gettingStartedOpen = signal(true);

  protected readonly steps: GettingStartedStep[] = [
    {
      title: 'dashboard.step1Title',
      description: 'dashboard.step1Text',
      icon: 'pi pi-building',
      route: '/settings/a',
      action: 'dashboard.step1Action',
      done: true,
    },
    {
      title: 'dashboard.step2Title',
      description: 'dashboard.step2Text',
      icon: 'pi pi-list',
      route: '/menu-b/item-1',
      action: 'dashboard.step2Action',
      done: false,
    },
    {
      title: 'dashboard.step3Title',
      description: 'dashboard.step3Text',
      icon: 'pi pi-palette',
      route: '/settings/c',
      action: 'dashboard.step3Action',
      done: false,
    },
  ];
  protected readonly stepsDone = this.steps.filter((step) => step.done).length;

  protected readonly stats = computed(() => {
    const random = seededRandom(this.period());
    const number = new Intl.NumberFormat(this.language.current());
    const money = new Intl.NumberFormat(this.language.current(), {
      style: 'currency',
      currency: 'USD',
      maximumFractionDigits: 0,
    });
    return STATS.map((stat) => {
      const value = Math.round(stat.max * (0.35 + random() * 0.65));
      return {
        ...stat,
        value: stat.format === 'money' ? money.format(value) : number.format(value),
      };
    });
  });

  private readonly colors = computed(() => {
    const palette = this.theme.palette();
    const dark = this.theme.darkMode();
    return {
      seriesA: palette[500],
      seriesB: dark ? palette[800] : palette[200],
      slices: [palette[700], palette[500], palette[300], dark ? palette[900] : palette[100]],
      text: dark ? '#d1d5db' : '#4b5563',
      grid: dark ? '#2b3544' : '#e5e7eb',
      surface: dark ? '#111827' : '#ffffff',
    };
  });

  private readonly months = computed(() => {
    const format = new Intl.DateTimeFormat(this.language.current(), { month: 'short' });
    return Array.from({ length: 12 }, (_, month) => format.format(new Date(2024, month, 1)));
  });

  protected readonly barLegend = computed<ChartLegendItem[]>(() => [
    { label: this.language.t('dashboard.seriesA'), color: this.colors().seriesA },
    { label: this.language.t('dashboard.seriesB'), color: this.colors().seriesB },
  ]);

  protected readonly barData = computed<ChartData<'bar'>>(() => {
    const random = seededRandom(this.period() * 31);
    const [a, b] = this.barLegend();
    return {
      labels: this.months(),
      datasets: [
        {
          label: a?.label,
          data: this.months().map(() => Math.round(40 + random() * 60)),
          backgroundColor: this.colors().seriesA,
          borderRadius: 6,
          maxBarThickness: 18,
        },
        {
          label: b?.label,
          data: this.months().map(() => Math.round(20 + random() * 50)),
          backgroundColor: this.colors().seriesB,
          borderRadius: 6,
          maxBarThickness: 18,
        },
      ],
    };
  });

  /** Canvas text does not inherit CSS, so charts get the app font and caption size explicitly. */
  private readonly chartFont = (() => {
    const style = getComputedStyle(inject(DOCUMENT).documentElement);
    const family = style.getPropertyValue('--font-family-base').trim() || 'sans-serif';
    const px = (token: string, fallback: number) =>
      parseFloat(style.getPropertyValue(token)) * 16 || fallback;
    return {
      ticks: { family, size: px('--font-size-xs', 12) },
      tooltipTitle: { family, size: px('--font-size-sm', 13), weight: 600 },
      tooltipBody: { family, size: px('--font-size-sm', 13) },
    };
  })();

  private readonly tooltip = {
    titleFont: this.chartFont.tooltipTitle,
    bodyFont: this.chartFont.tooltipBody,
    padding: 10,
    cornerRadius: 8,
    boxPadding: 4,
  };

  protected readonly barOptions = computed<ChartOptions<'bar'>>(() => {
    const { text, grid } = this.colors();
    const ticks = { color: text, font: this.chartFont.ticks };
    return {
      maintainAspectRatio: false,
      plugins: { legend: { display: false }, tooltip: this.tooltip },
      scales: {
        x: { ticks, grid: { display: false }, border: { display: false } },
        y: { ticks, grid: { color: grid }, border: { display: false } },
      },
    };
  });

  protected readonly doughnutLegend = computed<ChartLegendItem[]>(() =>
    [
      'dashboard.categoryA',
      'dashboard.categoryB',
      'dashboard.categoryC',
      'dashboard.categoryD',
    ].map((key, i) => ({
      label: this.language.t(key),
      color: this.colors().slices[i] ?? '#999999',
    })),
  );

  protected readonly doughnutData = computed<ChartData<'doughnut'>>(() => {
    const random = seededRandom(this.period() * 17);
    return {
      labels: this.doughnutLegend().map((item) => item.label),
      datasets: [
        {
          data: this.doughnutLegend().map(() => Math.round(10 + random() * 40)),
          backgroundColor: this.colors().slices,
          borderColor: this.colors().surface,
          borderWidth: 2,
        },
      ],
    };
  });

  protected readonly doughnutOptions = computed<ChartOptions<'doughnut'>>(() => ({
    maintainAspectRatio: false,
    cutout: '68%',
    plugins: { legend: { display: false }, tooltip: this.tooltip },
  }));

  protected toggleGettingStarted(): void {
    this.gettingStartedOpen.update((open) => !open);
  }
}
