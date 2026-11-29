import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { SITE_CONFIG } from '../../core/config/site.config';
import { BranchService } from '../../core/services/branch.service';
import { IconComponent, IconName } from '../../shared/components/icon.component';
import { PageHeroComponent } from '../../shared/components/page-hero.component';

/*
 * Content note: the founder, founding year and specialities below were supplied
 * by the owner. Add awards or other history only once the owner provides them.
 */
@Component({
  selector: 'app-about-page',
  imports: [RouterLink, PageHeroComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <app-page-hero
      [title]="'About ' + site.legalName"
      eyebrow="Our story"
      [lead]="'Traditional Telugu sweets and bakery treats in ' + site.city + ', made with care since ' + site.foundedYear + '.'"
      [crumbs]="[{ label: 'About' }]"
    >
      <p class="about__founded">Founded by <strong class="founder-name">{{ site.founder.name }}</strong> in {{ site.foundedYear }}</p>
    </app-page-hero>

    <!-- Founder -->
    <section class="section" aria-labelledby="founder-title">
      <div class="container founder">
        <figure class="founder__photo">
          <img
            [src]="site.founder.photo"
            [alt]="site.founder.name + ', founder of Sweet Estate'"
            width="885"
            height="887"
            fetchpriority="high"
          />
          <figcaption>
            <strong>{{ site.founder.name }}</strong>
            <span>{{ site.founder.role }}, {{ site.brandName }}</span>
          </figcaption>
        </figure>

        <div class="founder__story prose">
          <p class="eyebrow">Meet our founder</p>
          <h2 id="founder-title">A promise that started in {{ site.foundedYear }}</h2>
          <p>
            <strong class="founder-name">{{ site.founder.name }}</strong> founded {{ site.legalName }} in {{ site.foundedYear }} with one simple promise: deliver
            what we commit to, every time. Whether it is a single box of sweets for the family or a large order for a
            celebration, every customer can count on us to deliver.
          </p>
          <p>
            Under <strong class="founder-name">{{ site.founder.name }}</strong>’s leadership, Sweet Estate has become a trusted name for <strong>bulk orders and corporate
            gifting</strong>, and families across {{ site.city }} turn to us for <strong>wedding sweets</strong>. Our
            <strong>traditional Telugu sweets</strong> are what we are best known for, and we also make
            <strong>customised cakes and sweets</strong> made to order for your occasion.
          </p>
          <p>
            The very good feedback we receive from our customers is what keeps us going, and it is why we keep making
            every order with the same care we started with.
          </p>
          <div class="btn-row founder__actions">
            <a routerLink="/bulk-orders" class="btn">Plan a bulk order</a>
            <a routerLink="/contact" [queryParams]="{ type: 'Product enquiry' }" class="btn btn--outline">
              Ask about custom cakes
            </a>
          </div>
        </div>
      </div>
    </section>

    <!-- Specialities -->
    <section class="section section--ivory" aria-labelledby="known-title">
      <div class="container">
        <div class="section-head section-head--center">
          <div class="ornament"><span></span></div>
          <p class="eyebrow">What we are known for</p>
          <h2 id="known-title">Our specialities</h2>
        </div>
        <ul class="known">
          @for (k of specialities; track k.title) {
            <li class="known__item">
              <span class="known__icon"><app-icon [name]="k.icon" [size]="24" /></span>
              <h3>{{ k.title }}</h3>
              <p class="muted">{{ k.text }}</p>
            </li>
          }
        </ul>
      </div>
    </section>

    <!-- Overview -->
    <section class="section">
      <div class="container about">
        <div class="prose">
          <h2>Traditional Andhra sweets, close to home</h2>
          <p>
            {{ site.legalName }} focuses on the sweets and snacks Andhra families celebrate with, from regional
            favourites such as Kakinada Kaja and Pootharekulu to ghee sweets, fresh Bobbatlu, Mysore Pak, Sunnundalu,
            Ariselu, Bellam Gavvalu and milk-based sweets, alongside bakery products.
          </p>
          <p>
            With {{ site.totalBranches }} branches across {{ site.city }}, you can walk in, pick up a takeaway, or order
            for delivery through Swiggy and Zomato.
          </p>
        </div>

        <aside class="about__facts">
          <ul>
            <li><app-icon name="calendar" /> Serving {{ site.city }} since {{ site.foundedYear }}</li>
            <li><app-icon name="store" /> {{ site.totalBranches }} branches in {{ site.city }}</li>
            <li><app-icon name="sparkle" /> Famous for Telugu sweets</li>
            <li><app-icon name="gift" /> Bulk, wedding &amp; corporate orders</li>
            <li><app-icon name="heart" /> Customised cakes &amp; sweets</li>
          </ul>
        </aside>
      </div>
    </section>

    <section class="section section--ivory">
      <div class="container">
        <div class="grid grid--cards">
          <a routerLink="/sweets" class="card about__link">
            <h3>Explore the menu</h3>
            <p class="muted">Sweets and home foods with indicative prices.</p>
            <span class="link-arrow">Browse sweets</span>
          </a>
          <a routerLink="/branches" class="card about__link">
            <h3>Visit a branch</h3>
            <p class="muted">{{ branches.active().length }} branches listed with addresses and directions.</p>
            <span class="link-arrow">Find a branch</span>
          </a>
          <a routerLink="/bulk-orders" class="card about__link">
            <h3>Plan a celebration</h3>
            <p class="muted">Bulk sweets for weddings, festivals and corporate gifting.</p>
            <span class="link-arrow">Bulk orders</span>
          </a>
        </div>
      </div>
    </section>
  `,
  styles: `
    .about__founded { display: inline-block; margin: 20px 0 0; padding: 8px 18px; border-radius: 999px; background: var(--c-primary-soft); border: 1px solid var(--c-border-strong); font-size: 1.0625rem; }
    .founder { display: grid; grid-template-columns: minmax(0, 0.85fr) minmax(0, 1.3fr); gap: clamp(28px, 5vw, 64px); align-items: center; }
    @media (max-width: 860px) { .founder { grid-template-columns: 1fr; } }
    .founder__photo { margin: 0; position: relative; max-width: 440px; justify-self: center; width: 100%; }
    .founder__photo img { width: 100%; height: auto; aspect-ratio: 1; object-fit: cover; border-radius: var(--radius-lg); border: 4px solid var(--c-white); outline: 2px solid var(--c-accent); outline-offset: 6px; box-shadow: var(--shadow); }
    .founder__photo figcaption { position: absolute; left: 50%; bottom: -22px; transform: translateX(-50%); display: grid; text-align: center; padding: 10px 24px; border-radius: 999px; background: var(--c-accent); color: var(--c-on-accent); box-shadow: var(--shadow); white-space: nowrap; }
    .founder__photo figcaption strong { font-family: var(--font-display); font-size: 1.25rem; line-height: 1.2; }
    .founder__photo figcaption span { font-size: .8125rem; font-weight: 600; }
    @media (max-width: 860px) { .founder__photo { margin-bottom: 24px; } }
    .founder__story h2 { margin-top: 0; }
    .founder__story p:not(.eyebrow) { font-size: 1.125rem; }
    .founder__actions { margin-top: 24px; }
    .known { list-style: none; margin: 0; padding: 0; display: grid; gap: 20px; grid-template-columns: repeat(auto-fit, minmax(min(100%, 230px), 1fr)); }
    .known__item { padding: 24px; background: var(--c-cream); border: 1px solid var(--c-border); border-radius: var(--radius); }
    .known__item h3 { margin: 14px 0 6px; }
    .known__item p { margin: 0; font-size: .9688rem; }
    .known__icon { display: grid; place-items: center; width: 48px; height: 48px; border-radius: 50%; background: var(--c-primary-soft); color: var(--c-primary); }
    .about { display: grid; grid-template-columns: minmax(0, 1.6fr) minmax(0, 1fr); gap: clamp(28px, 5vw, 64px); align-items: start; }
    @media (max-width: 860px) { .about { grid-template-columns: 1fr; } }
    .about .prose h2:first-child { margin-top: 0; }
    .about .prose p { font-size: 1.125rem; }
    .about__facts ul { list-style: none; margin: 0; padding: 24px; display: grid; gap: 16px; background: var(--c-ivory); border: 1px solid var(--c-border); border-radius: var(--radius); outline: 1px solid var(--c-gold-soft); outline-offset: -8px; }
    .about__facts li { display: flex; gap: 12px; align-items: center; font-weight: 600; color: var(--c-primary-dark); }
    .about__facts app-icon { color: var(--c-gold); }
    .about__link { text-decoration: none; color: inherit; transition: border-color .18s ease; }
    .about__link:hover { border-color: var(--c-primary); color: inherit; }
  `,
})
export class AboutPage {
  protected readonly site = SITE_CONFIG;
  protected readonly branches = inject(BranchService);

  protected readonly specialities: { icon: IconName; title: string; text: string }[] = [
    {
      icon: 'gift',
      title: 'Bulk & corporate orders',
      text: 'Our speciality: large orders and corporate gifting, delivered as promised.',
    },
    {
      icon: 'heart',
      title: 'Wedding sweets',
      text: 'Sweets made for marriages and family functions.',
    },
    {
      icon: 'sparkle',
      title: 'Famous Telugu sweets',
      text: 'The traditional Telugu sweets our customers love most.',
    },
    {
      icon: 'edit',
      title: 'Customised cakes & sweets',
      text: 'Cakes and sweets made to order for your occasion.',
    },
  ];
}
