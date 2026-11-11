import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { EmptyStateComponent } from '../../shared/ui/empty-state/empty-state.component';

/** MenuD1: explains and opens the fullscreen demo (Page A). */
@Component({
  selector: 'app-kiosk-launcher',
  imports: [RouterLink, TranslocoPipe, EmptyStateComponent],
  template: `
    <div class="app-card">
      <app-empty-state
        icon="pi pi-desktop"
        [title]="'kiosk.launcherTitle' | transloco"
        [description]="'kiosk.launcherText' | transloco"
      >
        <a action routerLink="/page-a" class="launch-link">
          <i class="pi pi-window-maximize" aria-hidden="true"></i>
          {{ 'kiosk.open' | transloco }}
        </a>
      </app-empty-state>
    </div>
  `,
  styles: `
    .launch-link {
      display: inline-flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.5rem 1rem;
      border-radius: var(--radius-control);
      background: var(--p-primary-color);
      color: var(--p-primary-contrast-color);
      font-weight: var(--font-weight-medium);
      text-decoration: none;
    }
    .launch-link:hover {
      background: var(--p-primary-hover-color);
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class KioskLauncherComponent {}
