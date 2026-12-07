import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  isDevMode,
  signal,
} from '@angular/core';
import { TranslocoPipe } from '@jsverse/transloco';
import { Popover } from 'primeng/popover';
import { Tooltip } from 'primeng/tooltip';
import { MenuItem } from '../../core/models/menu.model';
import { LayoutService } from '../../core/services/layout.service';
import { ThemeService } from '../../core/services/theme.service';
import { MenuComponent } from '../menu/menu.component';
import { ThemeCustomizerComponent } from '../theme-customizer/theme-customizer.component';

@Component({
  selector: 'app-header',
  imports: [TranslocoPipe, Popover, Tooltip, MenuComponent, ThemeCustomizerComponent],
  templateUrl: './app-header.component.html',
  styleUrl: './app-header.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppHeaderComponent {
  readonly items = input.required<MenuItem[]>();

  protected readonly layout = inject(LayoutService);
  protected readonly theme = inject(ThemeService);

  protected readonly modes = [
    { dark: false, icon: 'pi pi-sun', label: 'header.light' },
    { dark: true, icon: 'pi pi-moon', label: 'header.dark' },
  ];

  protected readonly showMenuInHeader = computed(
    () => this.layout.isDesktop() && this.layout.layoutMode() === 'top',
  );
  /**
   * One menu toggle per screen size: collapses/expands the sidebar on desktop
   * (side layout) and opens the drawer on tablets. Phones use the bottom bar's
   * "More" instead, so the button is hidden there.
   */
  protected readonly showMenuButton = computed(() =>
    this.layout.isDesktop() ? this.layout.layoutMode() === 'side' : !this.layout.isMobile(),
  );
  protected readonly menuButtonLabel = computed(() => {
    if (!this.layout.isDesktop()) {
      return 'header.toggleMenu';
    }
    return this.layout.sidebarCollapsed() ? 'sidebar.expand' : 'sidebar.collapse';
  });
  protected readonly menuButtonExpanded = computed(() =>
    this.layout.isDesktop() ? !this.layout.sidebarCollapsed() : this.layout.mobileMenuOpen(),
  );

  /** The theme customizer is a design tool: hidden in production builds. */
  protected readonly showThemeCustomizer = isDevMode();

  // Open state of the theme popup, so its trigger shows the same band as an open menu.
  protected readonly themeOpen = signal(false);

  protected readonly popoverStyle = computed(() => ({
    width: this.layout.isMobile() ? 'calc(100vw - 1rem)' : '18rem',
  }));

  /** Switches the theme with the circle reveal starting at the clicked button. */
  protected setDarkMode(dark: boolean, event: MouseEvent): void {
    const rect = (event.currentTarget as HTMLElement).getBoundingClientRect();
    this.theme.setDarkMode(dark, { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 });
  }

  protected onMenuButton(): void {
    if (this.layout.isDesktop()) {
      this.layout.toggleSidebar();
    } else {
      this.layout.openMobileMenu();
    }
  }
}
