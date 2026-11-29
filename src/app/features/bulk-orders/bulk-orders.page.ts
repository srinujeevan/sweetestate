import { ChangeDetectionStrategy, Component, inject, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CatalogueService } from '../../core/services/catalogue.service';
import { SeoService } from '../../core/services/seo.service';
import { FaqItem, faqJsonLd } from '../../core/services/structured-data';
import { WhatsAppMessages } from '../../core/services/whatsapp.service';
import { IconComponent, IconName } from '../../shared/components/icon.component';
import { PageHeroComponent } from '../../shared/components/page-hero.component';
import { WhatsAppCtaComponent } from '../../shared/components/whatsapp-cta.component';
import { BulkOrderFormComponent } from './bulk-order-form.component';

/*
 * Content note: every statement here comes from the owner (bulk + corporate orders are
 * the speciality, wedding sweets, customised cakes and sweets, wholesale/reseller
 * enquiries welcome). No lead times, minimum quantities or prices are stated because
 * none were supplied — the FAQ says the team confirms these.
 */
export const BULK_FAQS: FaqItem[] = [
  {
    question: 'Do you take bulk sweet orders in Visakhapatnam?',
    answer:
      'Yes. Bulk and corporate orders are our speciality. We take bulk sweet orders across Visakhapatnam for weddings, corporate gifting, festivals, birthdays, anniversaries and functions. Send an enquiry on this page or WhatsApp us on +91 76740 95588.',
  },
  {
    question: 'Which sweets can I order in bulk?',
    answer:
      'You can order any sweet from our menu in bulk, including Telugu favourites such as Ariselu, Sunnundalu, Putharekulu, Bellam Gavvalu, Mysore Pak and Chandrakala. Tell us what you have in mind and the team will confirm what can be prepared for your date.',
  },
  {
    question: 'Can I order customised sweets or a custom cake?',
    answer:
      'Yes. We make customised cakes and sweets for weddings, birthdays and other occasions. Share your idea, quantity and date in the enquiry form and the team will discuss the options with you.',
  },
  {
    question: 'How early should I place a bulk order?',
    answer:
      'Please share your event date as early as you can. The team will confirm whether your sweets and quantity can be prepared for that date before you book.',
  },
  {
    question: 'Do you deliver bulk orders?',
    answer:
      'You can collect your order from a Sweet Estate branch. Delivery for bulk orders can also be discussed; the team confirms it based on your location and order.',
  },
  {
    question: 'How much does a bulk sweet order cost?',
    answer:
      'The price depends on the sweets, quantity and packaging you choose. The team will give you a quote before you confirm. Prices shown on the website are indicative.',
  },
  {
    question: 'Do you supply wholesale buyers and resellers?',
    answer:
      'Yes, we welcome wholesale and reseller enquiries. Share the sweets and quantities you need, and how often, and the team will get back to you.',
  },
  {
    question: 'Is sending an enquiry the same as placing an order?',
    answer:
      'No. An enquiry tells us what you need. Your order is booked only after the team confirms the sweets, quantity, price and date with you.',
  },
];

interface Occasion {
  icon: IconName;
  title: string;
  text: string;
  /** Pre-selects the occasion in the enquiry form. */
  formOccasion: string;
}

@Component({
  selector: 'app-bulk-orders-page',
  imports: [RouterLink, PageHeroComponent, BulkOrderFormComponent, WhatsAppCtaComponent, IconComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './bulk-orders.page.html',
  styleUrl: './bulk-orders.page.scss',
})
export class BulkOrdersPage {
  protected readonly catalogue = inject(CatalogueService);
  protected readonly msg = WhatsAppMessages.bulk();
  protected readonly faqs = BULK_FAQS;

  /** Query params: ?branch=…&occasion=… */
  readonly branch = input<string | undefined>();
  readonly occasion = input<string | undefined>();

  protected readonly occasions: Occasion[] = [
    {
      icon: 'heart',
      title: 'Wedding sweets in bulk',
      text: 'Sweets for the wedding ceremony, guests and return gifts, including traditional Telugu sweets for marriages.',
      formOccasion: 'Wedding',
    },
    {
      icon: 'store',
      title: 'Corporate gifting & office events',
      text: 'Sweet boxes for employees, clients and partners, plus sweets for office celebrations and meetings.',
      formOccasion: 'Corporate gifting',
    },
    {
      icon: 'calendar',
      title: 'Festival bulk orders',
      text: 'Sankranti, Diwali, Ugadi, Dasara and every festival when families and businesses share sweets.',
      formOccasion: 'Festival',
    },
    {
      icon: 'sparkle',
      title: 'Birthdays & anniversaries',
      text: 'Sweets and customised cakes for birthdays, anniversaries and milestone celebrations.',
      formOccasion: 'Birthday',
    },
    {
      icon: 'users',
      title: 'Functions & events',
      text: 'Housewarmings, naming ceremonies, poojas, community events and other functions.',
      formOccasion: 'Family function',
    },
    {
      icon: 'gift',
      title: 'Wholesale & resellers',
      text: 'Regular bulk supply of Andhra sweets for shops and resellers. Tell us what you need and how often.',
      formOccasion: 'Other',
    },
  ];

  protected readonly customisations: { title: string; text: string }[] = [
    { title: 'Choose your sweets', text: 'Pick a single sweet or an assortment from our menu and Telugu specialities.' },
    { title: 'Sweet gift boxes', text: 'Boxed sweets for guests, return gifts and corporate gifting. Ask us about box options.' },
    { title: 'Customised cakes & sweets', text: 'Cakes and sweets made to order for your occasion.' },
    { title: 'Quantity that fits', text: 'Order by the piece or by weight, from family functions to large events.' },
    { title: 'Pickup or delivery', text: 'Collect from a branch, or discuss delivery for your bulk order with the team.' },
  ];

  constructor() {
    inject(SeoService).setJsonLd('faq', faqJsonLd(BULK_FAQS));
  }

  protected jump(event: Event): void {
    event.preventDefault();
    const el = document.getElementById('bulk-form-title');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    el?.focus({ preventScroll: true });
  }
}
