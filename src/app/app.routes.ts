import { Routes } from '@angular/router';
import { environment } from '../environments/environment';
import { PageSeo } from './core/services/seo.service';

const seo = (value: PageSeo) => ({ seo: value });

/*
 * SEO metadata for static pages. Titles stay under ~60 characters and descriptions
 * at 120–160 so Google shows them in full; each is unique (checked by `npm run seo:audit`).
 * Dynamic pages (sweets/:slug, branches/:slug, guides/:slug, offers) set their own.
 */
export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./features/home/home.page').then((m) => m.HomePage),
    data: seo({
      title: 'Sweet Estate – Andhra Sweet Shop in Visakhapatnam',
      description:
        'Traditional Telugu and Andhra sweets in Vizag since 2011. Visit our branches, order online, or get bulk sweets for weddings, festivals and corporate gifting.',
    }),
  },
  {
    path: 'about',
    loadComponent: () => import('./features/about/about.page').then((m) => m.AboutPage),
    data: seo({
      title: 'About Sweet Estate – Telugu Sweet Shop in Vizag Since 2011',
      description:
        'Founded by Razhu in 2011, Sweet Estate is a Visakhapatnam sweet shop known for Telugu sweets, bulk and corporate orders, wedding sweets and custom cakes.',
    }),
  },
  {
    path: 'sweets',
    loadComponent: () => import('./features/products/product-list.page').then((m) => m.ProductListPage),
    data: seo({
      title: 'Indian Sweets Menu & Prices in Vizag',
      description:
        'Browse traditional Indian and Andhra sweets in Visakhapatnam: Chandrakala, Mysore Pak, Putharekulu, Sunnundalu, Ariselu and more, with indicative prices.',
    }),
  },
  {
    path: 'sweets/:slug',
    loadComponent: () => import('./features/products/product-detail.page').then((m) => m.ProductDetailPage),
  },
  {
    path: 'bakery-and-food',
    loadComponent: () => import('./features/bakery/bakery.page').then((m) => m.BakeryPage),
    data: seo({
      title: 'Bakery, Snacks & Custom Cakes in Vizag',
      description:
        'Bakery treats, savoury snacks, sweet gift boxes and customised cakes at Sweet Estate in Visakhapatnam. Ask what is available today or enquire on WhatsApp.',
    }),
  },
  {
    path: 'branches',
    loadComponent: () => import('./features/branches/branch-list.page').then((m) => m.BranchListPage),
    data: seo({
      title: 'Sweet Shops in Visakhapatnam – Our Branches',
      description:
        'Find a Sweet Estate sweet shop near you in Visakhapatnam: H.B. Colony, Seethammadhara and Madhavadhara. Addresses, opening hours, phone and directions.',
    }),
  },
  {
    path: 'branches/:slug',
    loadComponent: () => import('./features/branches/branch-detail.page').then((m) => m.BranchDetailPage),
  },
  {
    path: 'order-online',
    loadComponent: () => import('./features/order/order-online.page').then((m) => m.OrderOnlinePage),
    data: seo({
      title: 'Order Sweets Online in Visakhapatnam',
      description:
        'Buy sweets online in Vizag through Swiggy and Zomato, or call your nearest Sweet Estate branch to order for takeaway. Delivery coverage is set by the platform.',
    }),
  },
  {
    path: 'bulk-orders',
    loadComponent: () => import('./features/bulk-orders/bulk-orders.page').then((m) => m.BulkOrdersPage),
    data: seo({
      title: 'Bulk Sweets Order in Visakhapatnam',
      description:
        'Bulk sweet orders in Vizag for weddings, corporate gifting, festivals, birthdays and functions. Custom sweet boxes and cakes. Get a quote or WhatsApp us.',
    }),
  },
  {
    // Sets its own SEO: indexable only while real offers are running.
    path: 'offers',
    loadComponent: () => import('./features/offers/offers.page').then((m) => m.OffersPage),
  },
  {
    path: 'guides',
    loadComponent: () => import('./features/guides/guide-list.page').then((m) => m.GuideListPage),
    data: seo({
      title: 'Sweet Guides for Weddings, Festivals & Gifting',
      description:
        'Practical guides to choosing traditional sweets for Telugu weddings, festivals and corporate gifting, and how to place a bulk sweet order in Visakhapatnam.',
    }),
  },
  {
    path: 'guides/:slug',
    loadComponent: () => import('./features/guides/guide-detail.page').then((m) => m.GuideDetailPage),
  },
  {
    path: 'contact',
    loadComponent: () => import('./features/contact/contact.page').then((m) => m.ContactPage),
    data: seo({
      title: 'Contact Sweet Estate Vizag – Call or WhatsApp',
      description:
        'Contact Sweet Estate in Visakhapatnam. Call a branch, chat on WhatsApp at +91 76740 95588, or send an enquiry about sweets, custom cakes and bulk orders.',
    }),
  },
  {
    path: 'privacy-policy',
    loadComponent: () => import('./features/legal/privacy.page').then((m) => m.PrivacyPage),
    data: seo({
      title: 'Privacy Policy',
      description:
        'How Sweet Estate, Visakhapatnam, collects and uses the information you share through enquiry forms, WhatsApp links and analytics on this website.',
    }),
  },
  {
    path: 'terms',
    loadComponent: () => import('./features/legal/terms.page').then((m) => m.TermsPage),
    data: seo({
      title: 'Terms of Use',
      description:
        'Terms for using the Sweet Estate website, including indicative prices, the difference between enquiries and orders, and ordering through delivery platforms.',
    }),
  },
  {
    path: 'image-credits',
    loadComponent: () => import('./features/legal/image-credits.page').then((m) => m.ImageCreditsPage),
    data: seo({
      title: 'Image Credits',
      description:
        'Credits and Creative Commons licences for the representative sweet and gift box photos used on the Sweet Estate website.',
      noindex: true,
    }),
  },
  {
    path: 'admin',
    canMatch: [() => environment.adminPrototypeEnabled],
    loadChildren: () => import('./features/admin/admin.routes').then((m) => m.ADMIN_ROUTES),
    data: seo({ title: 'Admin (prototype)', description: 'Admin prototype', noindex: true }),
  },
  {
    // Prerendered to /404/index.html; the post-build script copies it to /404.html for static hosts.
    path: '404',
    loadComponent: () => import('./features/not-found/not-found.page').then((m) => m.NotFoundPage),
    data: seo({ title: 'Page not found', description: 'The page you were looking for could not be found.', noindex: true }),
  },
  {
    path: '**',
    loadComponent: () => import('./features/not-found/not-found.page').then((m) => m.NotFoundPage),
    data: seo({ title: 'Page not found', description: 'The page you were looking for could not be found.', noindex: true }),
  },
];
