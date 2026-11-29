import { TestBed } from '@angular/core/testing';
import { PRODUCTS } from '../data/products.data';
import { ContentStore } from '../state/content.store';
import {
  WHATSAPP_WELCOME_MESSAGE,
  WhatsAppMessages,
  WhatsAppService,
  buildWhatsAppUrl,
  formatWhatsAppNumber,
  normaliseWhatsAppNumber,
} from './whatsapp.service';

const NO_SOCIAL = { instagram: null, facebook: null, youtube: null };

describe('WhatsApp helpers', () => {
  it('accepts numbers with country code and strips formatting', () => {
    expect(normaliseWhatsAppNumber('+91 98765-43210')).toBe('919876543210');
  });

  it('rejects empty, too short, or leading-zero numbers', () => {
    expect(normaliseWhatsAppNumber(null)).toBeNull();
    expect(normaliseWhatsAppNumber('')).toBeNull();
    expect(normaliseWhatsAppNumber('12345')).toBeNull();
    expect(normaliseWhatsAppNumber('09876543210')).toBeNull();
    expect(normaliseWhatsAppNumber('91abc')).toBeNull();
  });

  it('returns no link when the number is missing or invalid', () => {
    expect(buildWhatsAppUrl(null, 'hi')).toBeNull();
    expect(buildWhatsAppUrl('123', 'hi')).toBeNull();
  });

  it('builds a wa.me link with an encoded message', () => {
    const url = buildWhatsAppUrl('919876543210', 'Hello & ₹30?');
    expect(url).toBe('https://wa.me/919876543210?text=' + encodeURIComponent('Hello & ₹30?'));
  });

  it('formats Indian numbers for display', () => {
    expect(formatWhatsAppNumber('917674095588')).toBe('+91 76740 95588');
    expect(formatWhatsAppNumber('447700900123')).toBe('+447700900123');
    expect(formatWhatsAppNumber(null)).toBeNull();
  });

  it('uses the requested welcome message for general chats', () => {
    expect(WhatsAppMessages.general()).toBe(
      'Hi, I visited your website and would like to know more about your services.',
    );
  });

  it('prefills product and variant details', () => {
    const p = PRODUCTS.find((x) => x.id === 'chandrakala')!;
    const msg = WhatsAppMessages.product(p, p.variants[0]);
    expect(msg).toContain('Chandrakala');
    expect(msg).toContain('250 grams');
    expect(msg).toContain('₹380');
  });
});

describe('WhatsAppService', () => {
  afterEach(() => TestBed.inject(ContentStore).resetToDefaults());

  it('is configured with the business WhatsApp number', () => {
    const service = TestBed.inject(WhatsAppService);
    expect(service.isConfigured()).toBeTrue();
    expect(service.displayNumber()).toBe('+91 76740 95588');
    expect(service.link(WHATSAPP_WELCOME_MESSAGE)).toBe(
      'https://wa.me/917674095588?text=Hi%2C%20I%20visited%20your%20website%20and%20would%20like%20to%20know%20more%20about%20your%20services.',
    );
  });

  it('produces no links when the number is removed', () => {
    TestBed.inject(ContentStore).saveSettings({ whatsappNumber: null, social: NO_SOCIAL });
    const service = TestBed.inject(WhatsAppService);
    expect(service.isConfigured()).toBeFalse();
    expect(service.link('hi')).toBeNull();
    expect(service.displayNumber()).toBeNull();
  });
});
