import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';

/** Page A: a fullscreen screen (route data `fullscreen: true`), e.g. for a POS or kiosk. */
@Component({
  selector: 'app-kiosk',
  imports: [RouterLink, TranslocoPipe],
  templateUrl: './kiosk.component.html',
  styleUrl: './kiosk.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class KioskComponent {
  protected readonly tiles = [
    { label: 'kiosk.tileA', icon: 'pi pi-shopping-bag' },
    { label: 'kiosk.tileB', icon: 'pi pi-ticket' },
    { label: 'kiosk.tileC', icon: 'pi pi-qrcode' },
    { label: 'kiosk.tileD', icon: 'pi pi-question-circle' },
  ];
}
