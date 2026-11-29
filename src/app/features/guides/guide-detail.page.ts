import { DatePipe } from '@angular/common';
import { ChangeDetectionStrategy, Component, computed, effect, inject, input, untracked } from '@angular/core';
import { RouterLink } from '@angular/router';
import { GUIDES, guideBySlug } from '../../core/data/guides.data';
import { SeoService } from '../../core/services/seo.service';
import { articleJsonLd } from '../../core/services/structured-data';
import { WhatsAppMessages } from '../../core/services/whatsapp.service';
import { PageHeroComponent } from '../../shared/components/page-hero.component';
import { WhatsAppCtaComponent } from '../../shared/components/whatsapp-cta.component';
import { GuideCardComponent } from './guide-card.component';

@Component({
  selector: 'app-guide-detail-page',
  imports: [RouterLink, DatePipe, PageHeroComponent, WhatsAppCtaComponent, GuideCardComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './guide-detail.page.html',
  styleUrl: './guide-detail.page.scss',
})
export class GuideDetailPage {
  private readonly seo = inject(SeoService);

  /** Route param :slug */
  readonly slug = input.required<string>();

  protected readonly guide = computed(() => guideBySlug(this.slug()));
  protected readonly others = computed(() => GUIDES.filter((g) => g.slug !== this.slug()).slice(0, 3));
  protected readonly whatsappMessage = computed(() => WhatsAppMessages.bulk(this.guide()?.cta.occasion ?? null));

  constructor() {
    effect(() => {
      const g = this.guide();
      untracked(() => {
        if (!g) {
          this.seo.update({ title: 'Guide not found', description: 'This guide could not be found.', noindex: true });
          return;
        }
        const path = `/guides/${g.slug}`;
        this.seo.update({
          title: g.seoTitle,
          description: g.description,
          path,
          type: 'article',
          image: '/' + g.photo.src,
          imageAlt: g.photo.alt,
        });
        this.seo.setJsonLd(
          'article',
          articleJsonLd({
            path,
            headline: g.title,
            description: g.description,
            image: g.photo.src,
            datePublished: g.datePublished,
            dateModified: g.dateModified,
          }),
        );
      });
    });
  }
}
