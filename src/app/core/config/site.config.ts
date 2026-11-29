/**
 * Business-level configuration — the single place for brand and contact settings.
 *
 * DATA INTEGRITY: only enter details the business owner has confirmed.
 * Anything left null is shown with a safe fallback on the site, never invented.
 *
 * Branches   → src/app/core/data/branches.data.ts
 * Products   → src/app/core/data/products.data.ts
 * Categories → src/app/core/data/categories.data.ts
 * Offers     → src/app/core/data/offers.data.ts
 * Domain / API / analytics → src/environments/
 */
export interface SocialLinks {
  instagram: string | null;
  facebook: string | null;
  youtube: string | null;
}

export interface SiteSettings {
  /**
   * Central WhatsApp Business number: digits only, with country code, no '+'.
   * Example format: '91XXXXXXXXXX'. Do NOT reuse a branch phone number unless
   * the owner confirms that number is on WhatsApp and should receive enquiries.
   */
  whatsappNumber: string | null;
  social: SocialLinks;
}

export const SITE_CONFIG = {
  brandName: 'Sweet Estate',
  legalName: 'Tapeswaram Vaari Sweet Estate',
  city: 'Visakhapatnam',
  cityShort: 'Vizag',
  region: 'Andhra Pradesh',
  country: 'India',
  /** Total branches the business operates; the branch data may hold fewer confirmed entries. */
  totalBranches: 5,
  /**
   * Official logo (supplied by the owner). `badge` is the same logo on a white disc so it
   * reads on both light and dark backgrounds; use it everywhere for consistency.
   * Source file: /public/images/sweetestate_logo.png
   */
  logo: {
    badge: 'images/brand/sweetestate-logo-badge.png',
    transparent: 'images/brand/sweetestate-logo.png',
    width: 184,
    height: 184,
  },
  /** Supplied by the owner. */
  foundedYear: 2011,
  founder: {
    name: 'Razhu',
    role: 'Founder',
    photo: 'images/razhu_half.jpeg',
  },
  /** Default 1200×630 social sharing image (cropped from the homepage banner). */
  ogImage: {
    path: '/images/og-sweetestate.jpg',
    alt: 'A plate of assorted Indian sweets beside a Sweet Estate gift box',
    width: 1200,
    height: 630,
  },
  /**
   * Product + Offer structured data. Off until the owner confirms that the listed
   * prices are current and availability can be stated (Google requires both to be
   * accurate). Turning it on adds Product/Offer JSON-LD to each sweet page.
   */
  productStructuredData: false,
  priceDisclaimer:
    'Prices shown are indicative and may vary by branch or ordering platform. Please confirm before placing an order.',
  defaults: {
    // Confirmed by the owner: the H.B. Colony number is on WhatsApp and receives enquiries.
    whatsappNumber: '917674095588',
    social: { instagram: null, facebook: null, youtube: null },
  } satisfies SiteSettings,
} as const;
