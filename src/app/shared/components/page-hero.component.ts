import { ChangeDetectionStrategy, Component, effect, inject, input, untracked } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { SeoService } from '../../core/services/seo.service';
import { breadcrumbJsonLd } from '../../core/services/structured-data';

export interface Crumb {
  label: string;
  path?: string;
}

/** Inner-page header with breadcrumbs, title and lead text. Extra content is projected below. */
@Component({
  selector: 'app-page-hero',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <section class="page-hero">
      <div class="container">
        @if (crumbs().length) {
          <nav class="breadcrumbs" aria-label="Breadcrumb">
            <ol>
              <li><a routerLink="/">Home</a></li>
              @for (c of crumbs(); track c.label; let last = $last) {
                <li>
                  @if (c.path && !last) {
                    <a [routerLink]="c.path">{{ c.label }}</a>
                  } @else {
                    <span [attr.aria-current]="last ? 'page' : null">{{ c.label }}</span>
                  }
                </li>
              }
            </ol>
          </nav>
        }
        @if (eyebrow()) {
          <p class="eyebrow">{{ eyebrow() }}</p>
        }
        <h1>{{ title() }}</h1>
        @if (lead()) {
          <p class="lead">{{ lead() }}</p>
        }
        <ng-content />
      </div>
    </section>
  `,
})
export class PageHeroComponent {
  readonly title = input.required<string>();
  readonly lead = input<string | null>(null);
  readonly eyebrow = input<string | null>(null);
  readonly crumbs = input<Crumb[]>([]);

  constructor() {
    const seo = inject(SeoService);
    const router = inject(Router);
    // Mirror the visible breadcrumb trail as BreadcrumbList structured data.
    effect(() => {
      const crumbs = this.crumbs();
      untracked(() => {
        const path = router.url.split(/[?#]/)[0];
        seo.setJsonLd(
          'breadcrumb',
          crumbs.length ? breadcrumbJsonLd(crumbs.map((c) => ({ name: c.label, path: c.path })), path) : null,
        );
      });
    });
  }
}
