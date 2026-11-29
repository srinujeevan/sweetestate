import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Guide } from '../../core/data/guides.data';

@Component({
  selector: 'app-guide-card',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <article class="gcard">
      <img
        [src]="guide().photo.src"
        [attr.srcset]="guide().photo.srcset"
        sizes="(max-width: 600px) 92vw, 360px"
        [alt]="guide().photo.alt"
        width="1280"
        height="960"
        loading="lazy"
        decoding="async"
      />
      <div class="gcard__body">
        <p class="gcard__meta">{{ guide().readingMinutes }} min read</p>
        <h3 class="gcard__title">
          <a [routerLink]="['/guides', guide().slug]">{{ guide().title }}</a>
        </h3>
        <p class="gcard__excerpt">{{ guide().excerpt }}</p>
        <span class="gcard__more" aria-hidden="true">Read guide →</span>
      </div>
    </article>
  `,
  styles: `
    :host { display: block; }
    .gcard { position: relative; height: 100%; display: flex; flex-direction: column; background: var(--c-ivory); border: 1px solid var(--c-border); border-radius: var(--radius); overflow: hidden; box-shadow: var(--shadow-sm); transition: box-shadow .2s ease, transform .2s ease; }
    .gcard:hover { box-shadow: var(--shadow); transform: translateY(-3px); }
    .gcard:focus-within { box-shadow: var(--focus); }
    img { width: 100%; height: auto; aspect-ratio: 16 / 10; object-fit: cover; }
    .gcard__body { display: flex; flex-direction: column; flex: 1; padding: 18px 20px 20px; }
    .gcard__meta { margin: 0 0 6px; font-size: .8125rem; font-weight: 700; letter-spacing: .08em; text-transform: uppercase; color: var(--c-gold-text); }
    .gcard__title { font-size: 1.25rem; margin: 0 0 8px; }
    .gcard__title a { color: var(--c-primary-dark); text-decoration: none; }
    .gcard__title a:focus-visible { box-shadow: none; }
    .gcard__title a::after { content: ''; position: absolute; inset: 0; }
    .gcard__excerpt { margin: 0 0 12px; color: var(--c-muted); font-size: .9688rem; }
    .gcard__more { margin-top: auto; font-weight: 600; color: var(--c-primary); }
  `,
})
export class GuideCardComponent {
  readonly guide = input.required<Guide>();
}
