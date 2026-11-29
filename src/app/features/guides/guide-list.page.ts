import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { GUIDES } from '../../core/data/guides.data';
import { PageHeroComponent } from '../../shared/components/page-hero.component';
import { GuideCardComponent } from './guide-card.component';

@Component({
  selector: 'app-guide-list-page',
  imports: [RouterLink, PageHeroComponent, GuideCardComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-page-hero
      title="Sweet Guides"
      eyebrow="Plan your celebration"
      lead="Practical advice on choosing traditional sweets for weddings, festivals and corporate gifting, and how bulk sweet orders work in Visakhapatnam."
      [crumbs]="[{ label: 'Guides' }]"
    />
    <section class="section">
      <div class="container">
        <h2 class="visually-hidden">All guides</h2>
        <div class="grid grid--cards">
          @for (g of guides; track g.slug) {
            <app-guide-card [guide]="g" />
          }
        </div>
        <p class="muted" style="margin-top: 32px">
          Ready to order? <a routerLink="/bulk-orders">Send a bulk order enquiry</a> or
          <a routerLink="/contact">contact our team</a>.
        </p>
      </div>
    </section>
  `,
})
export class GuideListPage {
  protected readonly guides = GUIDES;
}
