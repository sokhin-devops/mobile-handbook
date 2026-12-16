import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { Tone } from '../compare.model';

/**
 * Logo mark for each technology, drawn inline so it needs no requests and
 * stays sharp: Flutter, Android (Compose / native Kotlin), Kotlin (KMP) and
 * Swift, and React (React Native). Decorative: the label next to it carries the name.
 */
@Component({
  selector: 'app-tech-logo',
  template: `
    @switch (tone()) {
      @case ('fl') {
        <svg viewBox="0 0 256 317">
          <path fill="#47C5FB" d="M157.7 0 0 157.7l48.8 48.8L255.3 0z" />
          <path fill="#47C5FB" d="m156.6 145.4-84.4 84.4 49 49.7 48.7-48.7 85.4-85.4z" />
          <path fill="#00569E" d="m121.1 279.5 37.1 37.1h97l-85.4-85.8z" />
          <path fill="#00B5F8" d="m71.6 230.4 48.8-48.8 49.4 49.2-48.7 48.7z" />
        </svg>
      }
      @case ('co') {
        <svg viewBox="0 0 24 24">
          <path
            d="M6.2 8.8 4.3 5.6M17.8 8.8l1.9-3.2"
            stroke="#3DDC84"
            stroke-width="1.4"
            stroke-linecap="round"
          />
          <path fill="#3DDC84" d="M2 19a10 10 0 0 1 20 0z" />
          <circle cx="7.9" cy="14.6" r="1.15" fill="#fff" />
          <circle cx="16.1" cy="14.6" r="1.15" fill="#fff" />
        </svg>
      }
      @case ('mp') {
        <svg viewBox="0 0 24 24">
          <defs>
            <linearGradient
              [attr.id]="gid"
              x1="24"
              y1="0"
              x2="0"
              y2="24"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset=".1" stop-color="#E44857" />
              <stop offset=".5" stop-color="#C711E1" />
              <stop offset="1" stop-color="#7F52FF" />
            </linearGradient>
          </defs>
          <path [attr.fill]="'url(#' + gid + ')'" d="M24 24H0V0h24L12 12z" />
        </svg>
      }
      @case ('sw') {
        <svg viewBox="0 0 24 24">
          <defs>
            <linearGradient
              [attr.id]="gid"
              x1="12"
              y1="0"
              x2="12"
              y2="24"
              gradientUnits="userSpaceOnUse"
            >
              <stop stop-color="#F88A36" />
              <stop offset="1" stop-color="#FD2020" />
            </linearGradient>
          </defs>
          <rect width="24" height="24" rx="5.5" [attr.fill]="'url(#' + gid + ')'" />
          <path
            fill="#fff"
            d="M17.9 15.6c.9-2.9-.3-6.3-3-8.6 2 2.2 2.8 5 2.1 7.1-2.4-1.6-5.2-3.9-7.5-6.3 1.3 1.8 2.7 3.4 3.9 4.6-1.7-1.1-4-2.8-5.6-4.4 1.6 2.6 4.1 5.1 6.6 6.8-2.2 1-5.2.8-8-.8 1.8 2.3 4.4 3.6 7 3.6 1.8 0 3-.7 3.9-.5.7.2 1.2.7 1.4 1.1.2-1 0-1.9-.8-2.6z"
          />
        </svg>
      }
      @case ('rn') {
        <svg viewBox="-11.5 -10.2 23 20.5">
          <circle r="2.05" fill="#61DAFB" />
          <g fill="none" stroke="#61DAFB" stroke-width="1">
            <ellipse rx="11" ry="4.2" />
            <ellipse rx="11" ry="4.2" transform="rotate(60)" />
            <ellipse rx="11" ry="4.2" transform="rotate(120)" />
          </g>
        </svg>
      }
    }
  `,
  styles: `
    :host {
      display: inline-grid;
      flex: none;
      place-items: center;
      width: var(--logo-size, 1rem);
      height: var(--logo-size, 1rem);
    }
    svg {
      width: 100%;
      height: 100%;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
})
export class TechLogoComponent {
  readonly tone = input.required<Tone>();

  private static next = 0;
  /** Unique gradient id: several logos share one document. */
  protected readonly gid = `tech-logo-${TechLogoComponent.next++}`;
}
