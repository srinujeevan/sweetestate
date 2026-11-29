import { Injectable, computed, inject } from '@angular/core';
import { SITE_CONFIG } from '../config/site.config';
import { Branch } from '../models/branch.model';
import { Product, ProductVariant } from '../models/product.model';
import { ContentStore } from '../state/content.store';

/**
 * Validates a WhatsApp number: digits only (spaces, dashes, '+' are stripped),
 * country code included, 10–15 digits, no leading zero.
 */
export function normaliseWhatsAppNumber(raw: string | null | undefined): string | null {
  if (!raw) return null;
  const digits = raw.replace(/[\s\-()+]/g, '');
  return /^[1-9]\d{9,14}$/.test(digits) ? digits : null;
}

export function buildWhatsAppUrl(number: string | null, message: string): string | null {
  const valid = normaliseWhatsAppNumber(number);
  return valid ? `https://wa.me/${valid}?text=${encodeURIComponent(message)}` : null;
}

/** Formats a normalised number for display, e.g. '917674095588' → '+91 76740 95588'. */
export function formatWhatsAppNumber(normalised: string | null): string | null {
  if (!normalised) return null;
  const india = normalised.match(/^91(\d{5})(\d{5})$/);
  return india ? `+91 ${india[1]} ${india[2]}` : `+${normalised}`;
}

const GREETING = `Hello ${SITE_CONFIG.brandName},`;

/** Welcome message for general chats (header, footer, contact page, floating button). */
export const WHATSAPP_WELCOME_MESSAGE = 'Hi, I visited your website and would like to know more about your services.';

/** Contextual pre-filled messages. */
export const WhatsAppMessages = {
  general: (): string => WHATSAPP_WELCOME_MESSAGE,

  product: (product: Product, variant?: ProductVariant | null): string =>
    variant
      ? `${GREETING} I'd like to enquire about ${product.name} (${variant.label}, listed at ₹${variant.price}). Could you confirm the price and availability?`
      : `${GREETING} I'd like to enquire about ${product.name}. Could you confirm the price and availability?`,

  category: (categoryName: string): string =>
    `${GREETING} I'd like to know what is available in ${categoryName}.`,

  branch: (branch: Branch): string => `${GREETING} I have a question about your ${branch.name} branch.`,

  bulk: (occasion?: string | null): string =>
    occasion
      ? `${GREETING} I'd like to enquire about a bulk order for a ${occasion.toLowerCase()}.`
      : `${GREETING} I'd like to enquire about a bulk / gifting order.`,

  ordering: (): string => `${GREETING} I'd like to place an order. Could you help me?`,
};

@Injectable({ providedIn: 'root' })
export class WhatsAppService {
  private readonly store = inject(ContentStore);

  readonly number = computed(() => normaliseWhatsAppNumber(this.store.settings().whatsappNumber));
  readonly isConfigured = computed(() => this.number() !== null);
  /** Number as shown on the site, e.g. '+91 76740 95588'. */
  readonly displayNumber = computed(() => formatWhatsAppNumber(this.number()));

  /**
   * wa.me link (official Click to Chat), or null when no valid number is configured.
   * wa.me opens the WhatsApp app on phones and WhatsApp Web / desktop on computers.
   */
  link(message: string): string | null {
    return buildWhatsAppUrl(this.number(), message);
  }
}
