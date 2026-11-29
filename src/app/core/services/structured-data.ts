import { SITE_CONFIG } from '../config/site.config';
import { Branch } from '../models/branch.model';
import { Product } from '../models/product.model';
import { directionsUrl } from './branch.service';
import { absoluteUrl } from './seo.service';

/**
 * schema.org JSON-LD builders. They use ONLY business data supplied by the owner:
 * no ratings, reviews, coordinates or prices that are not on the page.
 * Every builder returns null when the site URL is not configured, because
 * structured data needs absolute URLs.
 */
const CONTEXT = 'https://schema.org';
const orgId = () => absoluteUrl('/#organization');

export interface Crumb {
  name: string;
  /** Path such as '/sweets'. The last crumb (current page) may omit it. */
  path?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export function organizationJsonLd(whatsappE164: string | null): object | null {
  const url = absoluteUrl('/');
  if (!url) return null;
  return {
    '@context': CONTEXT,
    '@type': 'Organization',
    '@id': orgId(),
    name: SITE_CONFIG.legalName,
    alternateName: SITE_CONFIG.brandName,
    url,
    logo: { '@type': 'ImageObject', url: absoluteUrl('/' + SITE_CONFIG.logo.badge), width: 184, height: 184 },
    image: absoluteUrl(SITE_CONFIG.ogImage.path),
    foundingDate: String(SITE_CONFIG.foundedYear),
    founder: { '@type': 'Person', name: SITE_CONFIG.founder.name },
    areaServed: { '@type': 'City', name: SITE_CONFIG.city },
    ...(whatsappE164
      ? { contactPoint: { '@type': 'ContactPoint', telephone: whatsappE164, contactType: 'customer service', areaServed: 'IN' } }
      : {}),
  };
}

export function websiteJsonLd(): object | null {
  const url = absoluteUrl('/');
  if (!url) return null;
  return {
    '@context': CONTEXT,
    '@type': 'WebSite',
    '@id': absoluteUrl('/#website'),
    url,
    name: SITE_CONFIG.brandName,
    alternateName: SITE_CONFIG.legalName,
    inLanguage: 'en-IN',
    publisher: { '@id': orgId() },
  };
}

/** 'Mo-Su 09:00-21:30' → OpeningHoursSpecification for every day in the range. */
export function openingHoursSpecification(schemaOrg: string): object[] | null {
  const days = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];
  const names = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
  const m = schemaOrg.match(/^(Mo|Tu|We|Th|Fr|Sa|Su)(?:-(Mo|Tu|We|Th|Fr|Sa|Su))?\s+(\d{2}:\d{2})-(\d{2}:\d{2})$/);
  if (!m) return null;
  const start = days.indexOf(m[1]);
  const end = m[2] ? days.indexOf(m[2]) : start;
  return [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: names.slice(start, end + 1),
      opens: m[3],
      closes: m[4],
    },
  ];
}

/** LocalBusiness data for one branch (FoodEstablishment is the closest schema.org type for a sweet shop). */
export function branchJsonLd(branch: Branch): object | null {
  if (branch.status !== 'active' || !branch.address) return null;
  const url = absoluteUrl(`/branches/${branch.slug}`);
  if (!url) return null;
  const hours = branch.hours ? openingHoursSpecification(branch.hours.schemaOrg) : null;
  const map = directionsUrl(branch);
  return {
    '@context': CONTEXT,
    '@type': 'FoodEstablishment',
    '@id': url + '#store',
    name: `${SITE_CONFIG.legalName} – ${branch.name}`,
    url,
    image: absoluteUrl(SITE_CONFIG.ogImage.path),
    logo: absoluteUrl('/' + SITE_CONFIG.logo.badge),
    address: {
      '@type': 'PostalAddress',
      streetAddress: branch.address.streetAddress,
      addressLocality: branch.address.locality,
      addressRegion: branch.address.region,
      ...(branch.address.postalCode ? { postalCode: branch.address.postalCode } : {}),
      addressCountry: 'IN',
    },
    ...(branch.phone ? { telephone: branch.phone.e164 } : {}),
    ...(hours ? { openingHoursSpecification: hours } : {}),
    ...(map ? { hasMap: map } : {}),
    priceRange: '₹',
    currenciesAccepted: 'INR',
    parentOrganization: { '@id': orgId() },
  };
}

export function breadcrumbJsonLd(crumbs: Crumb[], currentPath: string): object | null {
  const home = absoluteUrl('/');
  if (!home) return null;
  const items = [{ name: 'Home', path: '/' }, ...crumbs];
  return {
    '@context': CONTEXT,
    '@type': 'BreadcrumbList',
    itemListElement: items.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.path ?? (i === items.length - 1 ? currentPath : '/')),
    })),
  };
}

export function faqJsonLd(faqs: FaqItem[]): object | null {
  if (!absoluteUrl('/') || !faqs.length) return null;
  return {
    '@context': CONTEXT,
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };
}

export function articleJsonLd(a: {
  path: string;
  headline: string;
  description: string;
  image: string;
  datePublished: string;
  dateModified: string;
}): object | null {
  const url = absoluteUrl(a.path);
  if (!url) return null;
  return {
    '@context': CONTEXT,
    '@type': 'Article',
    '@id': url + '#article',
    mainEntityOfPage: url,
    headline: a.headline,
    description: a.description,
    image: absoluteUrl('/' + a.image.replace(/^\//, '')),
    datePublished: a.datePublished,
    dateModified: a.dateModified,
    inLanguage: 'en-IN',
    author: { '@id': orgId() },
    publisher: { '@id': orgId() },
  };
}

/**
 * Product + Offer data. Only emitted when SITE_CONFIG.productStructuredData is true
 * (owner-confirmed prices). Availability is never asserted unless known per variant.
 */
export function productJsonLd(product: Product): object | null {
  if (!SITE_CONFIG.productStructuredData) return null;
  const url = absoluteUrl(`/sweets/${product.slug}`);
  if (!url || !product.variants.length) return null;
  return {
    '@context': CONTEXT,
    '@type': 'Product',
    '@id': url + '#product',
    name: product.name,
    description: product.shortDescription,
    ...(product.image ? { image: absoluteUrl('/' + product.image.src) } : {}),
    brand: { '@type': 'Brand', name: SITE_CONFIG.brandName },
    offers: product.variants.map((v) => ({
      '@type': 'Offer',
      name: v.label,
      price: v.price.toFixed(2),
      priceCurrency: 'INR',
      url,
      seller: { '@id': orgId() },
      ...(v.available === true ? { availability: 'https://schema.org/InStock' } : {}),
      ...(v.available === false ? { availability: 'https://schema.org/OutOfStock' } : {}),
    })),
  };
}
