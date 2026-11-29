import { GUIDES } from '../data/guides.data';
import { BULK_FAQS } from '../../features/bulk-orders/bulk-orders.page';
import { clipText } from '../utils/text';
import { openingHoursSpecification } from './structured-data';

describe('openingHoursSpecification', () => {
  it('expands a day range into schema.org OpeningHoursSpecification', () => {
    expect(openingHoursSpecification('Mo-Su 09:00-21:30')).toEqual([
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: '09:00',
        closes: '21:30',
      },
    ]);
  });

  it('returns null for formats it cannot parse (rather than guessing)', () => {
    expect(openingHoursSpecification('Daily, 9 to 9')).toBeNull();
  });
});

describe('clipText', () => {
  it('keeps short text unchanged', () => {
    expect(clipText('Fresh sweets in Vizag.')).toBe('Fresh sweets in Vizag.');
  });

  it('cuts long text at a word boundary within the limit', () => {
    const out = clipText('word '.repeat(60), 160);
    expect(out.length).toBeLessThanOrEqual(160);
    expect(out.endsWith('…')).toBeTrue();
    expect(out).not.toContain('wor…');
  });
});

describe('SEO content integrity', () => {
  it('gives every guide a unique slug, a ≤50-char SEO title and a 120–160 char description', () => {
    expect(new Set(GUIDES.map((g) => g.slug)).size).toBe(GUIDES.length);
    for (const g of GUIDES) {
      expect(g.seoTitle.length).withContext(g.slug).toBeLessThanOrEqual(50);
      expect(g.description.length).withContext(g.slug).toBeGreaterThanOrEqual(120);
      expect(g.description.length).withContext(g.slug).toBeLessThanOrEqual(160);
    }
  });

  it('keeps bulk FAQ answers free of invented lead times, minimums or prices', () => {
    for (const f of BULK_FAQS) {
      expect(f.answer).withContext(f.question).not.toMatch(/\b\d+\s*(days?|hours?|weeks?|kg|pieces|boxes)\b/i);
      expect(f.answer).withContext(f.question).not.toMatch(/₹\s*\d/);
    }
  });
});
