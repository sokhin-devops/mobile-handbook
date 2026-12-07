import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoPipe } from '@jsverse/transloco';
import { Button } from 'primeng/button';
import { COMPARISONS } from '../compare/data/comparisons.data';
import { TechLogoComponent } from '../compare/ui/tech-logo.component';

/** 404: a friendly message plus a shortcut to every comparison. */
@Component({
  selector: 'app-not-found',
  imports: [RouterLink, TranslocoPipe, Button, TechLogoComponent],
  template: `
    <section class="nf app-card">
      <div class="nf-art" aria-hidden="true">
        <span class="nf-code">404</span>
        <span class="nf-icon"><i class="pi pi-compass"></i></span>
      </div>

      <h1>{{ 'notFound.title' | transloco }}</h1>
      <p class="nf-text">{{ 'notFound.text' | transloco }}</p>
      <p-button icon="pi pi-home" [label]="'notFound.home' | transloco" routerLink="/" />

      <div class="nf-links">
        <p class="nf-label">{{ 'notFound.suggest' | transloco }}</p>
        <ul>
          @for (item of comparisons; track item.key) {
            <li>
              <a [routerLink]="'/' + item.key">
                <span class="nf-logos">
                  <app-tech-logo [tone]="item.left.tone" />
                  <app-tech-logo [tone]="item.right.tone" />
                </span>
                <span class="nf-title">{{ item.hero.title }}</span>
                <i class="pi pi-arrow-right" aria-hidden="true"></i>
              </a>
            </li>
          }
        </ul>
      </div>
    </section>
  `,
  styles: `
    @use 'typography' as type;

    :host {
      display: block;
    }

    .nf {
      display: flex;
      flex-direction: column;
      align-items: center;
      max-width: 40rem;
      margin: clamp(0.5rem, 4vh, 3rem) auto;
      padding: clamp(1.5rem, 5vw, 3rem);
      text-align: center;
      animation: nf-in 420ms cubic-bezier(0.22, 1, 0.36, 1) both;
    }

    @keyframes nf-in {
      from {
        opacity: 0;
        transform: translateY(10px);
      }
    }

    .nf-art {
      position: relative;
      margin-bottom: 1rem;
    }

    .nf-code {
      display: block;
      font-size: clamp(4.5rem, 14vw, 7rem);
      font-weight: 800;
      line-height: 1;
      letter-spacing: -0.04em;
      background: linear-gradient(135deg, var(--color-primary), var(--color-primary-strong));
      -webkit-background-clip: text;
      background-clip: text;
      color: transparent;
      opacity: 0.9;
    }

    .nf-icon {
      position: absolute;
      right: -0.75rem;
      bottom: -0.25rem;
      display: grid;
      place-items: center;
      width: 2.75rem;
      height: 2.75rem;
      border: 3px solid var(--color-surface);
      border-radius: 50%;
      background: var(--color-primary-50);
      color: var(--color-primary-strong);

      i {
        font-size: 1.25rem;
        animation: nf-spin 6s ease-in-out infinite;
      }
    }

    @keyframes nf-spin {
      0%,
      100% {
        transform: rotate(-20deg);
      }
      50% {
        transform: rotate(25deg);
      }
    }

    h1 {
      margin: 0 0 0.5rem;
      @include type.heading(2xl);
    }

    .nf-text {
      max-width: 42ch;
      margin: 0 0 1.5rem;
      color: var(--color-text-secondary);
    }

    .nf-links {
      align-self: stretch;
      margin-top: 2rem;
      padding-top: 1.5rem;
      border-top: 1px solid var(--color-border);
      text-align: left;

      ul {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(min(100%, 15rem), 1fr));
        gap: 0.625rem;
        margin: 0;
        padding: 0;
        list-style: none;
      }

      a {
        display: flex;
        align-items: center;
        gap: 0.75rem;
        padding: 0.75rem 0.875rem;
        border: 1px solid var(--color-border);
        border-radius: var(--radius-control);
        color: var(--color-text);
        text-decoration: none;
        transition:
          border-color 150ms ease,
          background-color 150ms ease;

        &:hover {
          border-color: var(--color-primary);
          background: var(--color-primary-50);
        }

        &:focus-visible {
          outline: 2px solid var(--color-primary-strong);
          outline-offset: 2px;
        }

        > i {
          margin-left: auto;
          color: var(--color-muted);
          font-size: 0.75rem;
        }
      }
    }

    .nf-label {
      margin: 0 0 0.75rem;
      color: var(--color-muted);
      @include type.overline;
    }

    .nf-logos {
      display: inline-flex;
      flex: none;

      app-tech-logo {
        --logo-size: 1.125rem;
        padding: 0.25rem;
        border: 1px solid var(--color-border);
        border-radius: 50%;
        background: var(--color-surface);

        & + app-tech-logo {
          margin-left: -0.375rem;
        }
      }
    }

    .nf-title {
      @include type.text(sm);
      @include type.weight(semibold);
    }

    @media (prefers-reduced-motion: reduce) {
      .nf,
      .nf-icon i {
        animation: none;
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class NotFoundComponent {
  protected readonly comparisons = COMPARISONS;
}
