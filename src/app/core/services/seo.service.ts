import { DOCUMENT } from '@angular/common';
import { Injectable, inject } from '@angular/core';
import { Meta, Title } from '@angular/platform-browser';
import { environment } from '../../../environments/environment';
import { SITE_CONFIG } from '../config/site.config';

export interface PageSeo {
  /** Page title. A " | Sweet Estate" suffix is added unless the brand is already present. */
  title: string;
  /** 120–160 characters, unique per page. */
  description: string;
  /** Path for canonical URL, e.g. '/sweets'. Defaults to the current route. */
  path?: string;
  noindex?: boolean;
  type?: 'website' | 'article';
  /** Share image path under /public (1200×630 ideal). Defaults to the site share image. */
  image?: string | null;
  imageAlt?: string;
}

const TITLE_SUFFIX = SITE_CONFIG.brandName;
/** JSON-LD blocks that describe the whole site and survive navigation. */
const SITE_WIDE_JSONLD = ['organization', 'website'];

export function absoluteUrl(path: string): string | null {
  if (!environment.siteUrl) return null;
  return environment.siteUrl.replace(/\/$/, '') + (path.startsWith('/') ? path : '/' + path);
}

/** Title, meta description, robots, canonical, Open Graph, Twitter Card and JSON-LD management. */
@Injectable({ providedIn: 'root' })
export class SeoService {
  private readonly title = inject(Title);
  private readonly meta = inject(Meta);
  private readonly doc = inject(DOCUMENT);

  constructor() {
    // Search Console HTML-tag verification (public token, safe in the page).
    if (environment.googleSiteVerification) {
      this.meta.updateTag({ name: 'google-site-verification', content: environment.googleSiteVerification });
    }
  }

  update(seo: PageSeo): void {
    const fullTitle = seo.title.includes(SITE_CONFIG.brandName) ? seo.title : `${seo.title} | ${TITLE_SUFFIX}`;
    this.title.setTitle(fullTitle);
    this.meta.updateTag({ name: 'description', content: seo.description });
    this.meta.updateTag({
      name: 'robots',
      content: seo.noindex ? 'noindex, nofollow' : 'index, follow, max-image-preview:large, max-snippet:-1',
    });

    const url = seo.path !== undefined ? absoluteUrl(seo.path) : null;
    this.setCanonical(seo.noindex ? null : url);

    // Open Graph (Facebook, WhatsApp, LinkedIn previews)
    this.meta.updateTag({ property: 'og:title', content: fullTitle });
    this.meta.updateTag({ property: 'og:description', content: seo.description });
    this.meta.updateTag({ property: 'og:type', content: seo.type ?? 'website' });
    this.meta.updateTag({ property: 'og:site_name', content: SITE_CONFIG.legalName });
    this.meta.updateTag({ property: 'og:locale', content: 'en_IN' });
    if (url) this.meta.updateTag({ property: 'og:url', content: url });
    else this.meta.removeTag("property='og:url'");

    const isDefaultImage = seo.image === undefined || seo.image === null;
    const imagePath = isDefaultImage ? SITE_CONFIG.ogImage.path : seo.image!;
    const image = imagePath ? absoluteUrl(imagePath) : null;
    const imageAlt = seo.imageAlt ?? SITE_CONFIG.ogImage.alt;
    if (image) {
      this.meta.updateTag({ property: 'og:image', content: image });
      this.meta.updateTag({ property: 'og:image:alt', content: imageAlt });
      if (isDefaultImage) {
        this.meta.updateTag({ property: 'og:image:width', content: String(SITE_CONFIG.ogImage.width) });
        this.meta.updateTag({ property: 'og:image:height', content: String(SITE_CONFIG.ogImage.height) });
      } else {
        this.meta.removeTag("property='og:image:width'");
        this.meta.removeTag("property='og:image:height'");
      }
    } else {
      ['og:image', 'og:image:alt', 'og:image:width', 'og:image:height'].forEach((p) =>
        this.meta.removeTag(`property='${p}'`),
      );
    }

    // Twitter / X card
    this.meta.updateTag({ name: 'twitter:card', content: 'summary_large_image' });
    this.meta.updateTag({ name: 'twitter:title', content: fullTitle });
    this.meta.updateTag({ name: 'twitter:description', content: seo.description });
    if (image) {
      this.meta.updateTag({ name: 'twitter:image', content: image });
      this.meta.updateTag({ name: 'twitter:image:alt', content: imageAlt });
    } else {
      this.meta.removeTag("name='twitter:image'");
      this.meta.removeTag("name='twitter:image:alt'");
    }
  }

  /** Adds/replaces a JSON-LD block. Pass null to remove it. */
  setJsonLd(id: string, data: object | null): void {
    const elementId = `jsonld-${id}`;
    this.doc.getElementById(elementId)?.remove();
    if (!data) return;
    const script = this.doc.createElement('script');
    script.type = 'application/ld+json';
    script.id = elementId;
    // JSON.stringify output is safe as text; escape '<' to prevent </script> breakouts.
    script.textContent = JSON.stringify(data).replace(/</g, '\\u003c');
    this.doc.head.appendChild(script);
  }

  /** Removes page-specific JSON-LD blocks (keeps the site-wide Organization and WebSite blocks). */
  clearPageJsonLd(): void {
    const keep = SITE_WIDE_JSONLD.map((id) => `:not(#jsonld-${id})`).join('');
    this.doc.head.querySelectorAll(`script[type="application/ld+json"]${keep}`).forEach((el) => el.remove());
  }

  private setCanonical(url: string | null): void {
    let link = this.doc.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!url) {
      link?.remove();
      return;
    }
    if (!link) {
      link = this.doc.createElement('link');
      link.rel = 'canonical';
      this.doc.head.appendChild(link);
    }
    link.href = url;
  }
}
