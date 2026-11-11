import { ChangeDetectionStrategy, Component, computed, inject, input, signal } from '@angular/core';
import { Router } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { MenuItem as PrimeMenuItem } from 'primeng/api';
import { Button } from 'primeng/button';
import { Menu } from 'primeng/menu';
import { Popover } from 'primeng/popover';
import { Tooltip } from 'primeng/tooltip';
import { APP_OPTIONS } from '../../core/config/app-options.config';
import { OrganizationOption } from '../../core/models/layout.model';
import { MenuItem } from '../../core/models/menu.model';
import { LanguageService } from '../../core/services/language.service';
import { LayoutService } from '../../core/services/layout.service';
import { PageMetaService } from '../../core/services/page-meta.service';
import { PermissionService } from '../../core/services/permission.service';
import { matchesRoute } from '../../core/utils/menu.utils';
import { EmptyStateComponent } from '../../shared/ui/empty-state/empty-state.component';
import { MenuComponent } from '../menu/menu.component';
import { ThemeCustomizerComponent } from '../theme-customizer/theme-customizer.component';

interface HeaderNotification {
  id: number;
  /** Translation keys. */
  title: string;
  time: string;
}

/**
 * Design tokens for the header's popup menus (organisation, language), so they
 * match the menu bar's dropdowns: header colour, full-width rows, darker band.
 */
const HEADER_MENU_TOKENS = {
  root: {
    background: 'var(--color-header-bg)',
    borderColor: 'transparent',
    color: 'var(--color-header-text)',
    borderRadius: '0 0 var(--radius-control) var(--radius-control)',
    shadow: '0 8px 20px rgb(16 24 40 / 0.18)',
  },
  list: { padding: '0', gap: '0' },
  item: {
    color: 'var(--color-header-text)',
    focusColor: 'var(--color-header-text)',
    focusBackground: 'var(--color-header-active)',
    padding: '0.875rem 1.25rem',
    borderRadius: '0',
    gap: '0.625rem',
    icon: { color: 'var(--color-header-text)', focusColor: 'var(--color-header-text)' },
    label: { fontWeight: 'var(--font-weight-semibold)', fontSize: 'var(--font-size-base)' },
  },
};

/** Demo data only. */
const MOCK_NOTIFICATIONS: HeaderNotification[] = [
  { id: 1, title: 'notifications.sample1', time: 'notifications.time1' },
  { id: 2, title: 'notifications.sample2', time: 'notifications.time2' },
  { id: 3, title: 'notifications.sample3', time: 'notifications.time3' },
];

/** A popup menu entry; the current one gets a check and the darker band. */
function selectableItem(label: string, current: boolean, command: () => void): PrimeMenuItem {
  return {
    label,
    // 'pi' alone keeps an empty icon slot so labels stay aligned.
    icon: current ? 'pi pi-check' : 'pi',
    styleClass: current ? 'is-current' : undefined,
    command,
  };
}

@Component({
  selector: 'app-header',
  imports: [
    TranslocoPipe,
    Button,
    Menu,
    Popover,
    Tooltip,
    MenuComponent,
    ThemeCustomizerComponent,
    EmptyStateComponent,
  ],
  templateUrl: './app-header.component.html',
  styleUrl: './app-header.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppHeaderComponent {
  readonly items = input.required<MenuItem[]>();

  protected readonly layout = inject(LayoutService);
  protected readonly language = inject(LanguageService);
  private readonly options = inject(APP_OPTIONS);
  private readonly router = inject(Router);
  private readonly page = inject(PageMetaService);
  private readonly permissions = inject(PermissionService);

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
  protected readonly settingsActive = computed(() => matchesRoute('/settings', this.page.url()));
  protected readonly canOpenSettings = computed(() =>
    this.permissions.can(this.options.settingsPermission),
  );

  protected readonly menuTokens = HEADER_MENU_TOKENS;

  // Open state of each popup, so its trigger shows the same band as an open menu.
  protected readonly orgMenuOpen = signal(false);
  protected readonly languageMenuOpen = signal(false);
  protected readonly notificationsOpen = signal(false);
  protected readonly themeOpen = signal(false);

  protected readonly organization = signal<OrganizationOption | undefined>(
    this.options.organizations[0],
  );
  protected readonly organizationInitial = computed(() =>
    (this.organization()?.name ?? '?').trim().charAt(0).toUpperCase(),
  );
  protected readonly organizationItems = computed<PrimeMenuItem[]>(() =>
    this.options.organizations.map((org) =>
      selectableItem(org.name, org.id === this.organization()?.id, () =>
        this.organization.set(org),
      ),
    ),
  );

  protected readonly languageItems = computed<PrimeMenuItem[]>(() =>
    this.language.languages.map((option) =>
      selectableItem(option.name, option.code === this.language.current(), () =>
        this.language.use(option.code),
      ),
    ),
  );

  protected readonly notifications = signal(MOCK_NOTIFICATIONS);

  protected readonly popoverStyle = computed(() => ({
    width: this.layout.isMobile() ? 'calc(100vw - 1rem)' : '18rem',
  }));

  protected onMenuButton(): void {
    if (this.layout.isDesktop()) {
      this.layout.toggleSidebar();
    } else {
      this.layout.openMobileMenu();
    }
  }

  protected openSettings(): void {
    void this.router.navigateByUrl('/settings');
  }

  protected markAllRead(): void {
    this.notifications.set([]);
  }
}
