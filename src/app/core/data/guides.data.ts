import { STOCK_PHOTOS, StockPhoto } from './stock-photos.data';

/**
 * "Sweet Guides" — helpful articles that answer real customer questions and link to
 * Bulk Orders. Content rules: general advice and widely known traditions are fine;
 * statements about Sweet Estate use only owner-supplied facts (no lead times,
 * minimum quantities, prices or delivery promises).
 */
export interface GuideSection {
  heading: string;
  paragraphs?: string[];
  list?: string[];
}

export interface Guide {
  slug: string;
  /** On-page H1. */
  title: string;
  /** <title> (brand suffix added automatically). Keep ≤ 50 characters. */
  seoTitle: string;
  /** Meta description, 120–160 characters. */
  description: string;
  excerpt: string;
  photo: StockPhoto;
  datePublished: string;
  dateModified: string;
  readingMinutes: number;
  intro: string;
  sections: GuideSection[];
  cta: { text: string; label: string; occasion: string | null };
  links: { label: string; path: string }[];
}

const PUBLISHED = '2026-11-29';

export const GUIDES: Guide[] = [
  {
    slug: 'how-to-place-a-bulk-sweet-order',
    title: 'How to Place a Bulk Sweet Order in Visakhapatnam',
    seoTitle: 'How to Place a Bulk Sweet Order in Vizag',
    description:
      'A step-by-step guide to ordering sweets in bulk in Visakhapatnam: estimating quantities, choosing sweets, packing, pickup or delivery, and getting a quote.',
    excerpt: 'Step by step: estimating quantities, choosing sweets and packing, and what to include in your enquiry.',
    photo: STOCK_PHOTOS.giftBoxGold,
    datePublished: PUBLISHED,
    dateModified: PUBLISHED,
    readingMinutes: 4,
    intro:
      'Ordering sweets in bulk for a wedding, festival or office celebration is much easier when you know what to share up front. Here is how a bulk sweet order works at Sweet Estate, from the first idea to a confirmed order.',
    sections: [
      {
        heading: '1. Fix the occasion and date',
        paragraphs: [
          'Start with the occasion and the date you need the sweets. A wedding, a Sankranti gift for a whole team and a birthday at home all need different quantities and packing, so this shapes everything else.',
          'Share your date as early as you can. The team will confirm whether your sweets and quantity can be prepared in time before you book.',
        ],
      },
      {
        heading: '2. Estimate how many sweets you need',
        paragraphs: [
          'Count the guests or recipients first. For gift boxes, the simplest plan is one box per family, employee or client. For serving at an event, decide roughly how many pieces each guest is likely to have and multiply.',
          'It is fine to give a rough number in your enquiry. Our team can help you adjust it once you discuss the menu.',
        ],
      },
      {
        heading: '3. Choose your sweets',
        paragraphs: [
          'Mix crowd favourites with a few specialities. Popular choices from our menu include Mysore Pak, Chandrakala, Ariselu, Sunnundalu, Putharekulu and Bellam Gavvalu. Sugar-free versions are available for selected sweets, which helps when elders or guests with dietary preferences are attending.',
          'If you have a specific sweet in mind that is not on the online menu, such as Kakinada Kaja or Bobbatlu, just ask. We also make customised cakes and sweets for special occasions.',
        ],
      },
      {
        heading: '4. Decide how the sweets should be packed',
        paragraphs: [
          'Think about how the sweets will be used. Serving at a function needs different packing from gifting. For return gifts and corporate gifting, sweet boxes are the usual choice. Ask us about the box options available for your order.',
        ],
      },
      {
        heading: '5. Pickup or delivery',
        paragraphs: [
          'You can collect your order from a Sweet Estate branch in Visakhapatnam. Delivery for bulk orders can also be discussed; the team confirms it based on your location and order.',
        ],
      },
      {
        heading: '6. Send your enquiry',
        paragraphs: ['Use the bulk order form or WhatsApp. Including these details gets you an accurate quote faster:'],
        list: [
          'Occasion and date',
          'Approximate quantity (pieces, weight or number of boxes)',
          'Sweets you would like, or "suggest a mix"',
          'Packing: loose, trays or gift boxes',
          'Pickup branch, or delivery area',
          'Your name and mobile number',
        ],
      },
      {
        heading: 'What happens next',
        paragraphs: [
          'The team will get back to you to confirm the sweets, packing, pickup or delivery, and the price. Your order is booked only once you confirm these details, so there are no surprises.',
        ],
      },
    ],
    cta: { text: 'Ready to plan your order?', label: 'Get a Bulk Order Quote', occasion: null },
    links: [
      { label: 'Bulk orders & gifting', path: '/bulk-orders' },
      { label: 'Browse the sweets menu', path: '/sweets' },
      { label: 'Find a branch for pickup', path: '/branches' },
    ],
  },
  {
    slug: 'sweets-for-telugu-weddings',
    title: 'How to Choose Sweets for a Telugu Wedding',
    seoTitle: 'How to Choose Sweets for a Telugu Wedding',
    description:
      'Planning wedding sweets in Vizag? How to choose traditional Telugu sweets, balance the menu, plan quantities and return gift boxes for a Telugu wedding.',
    excerpt: 'Traditional choices, balancing the menu, quantities and return gift boxes for a Telugu wedding.',
    photo: STOCK_PHOTOS.chandrakala,
    datePublished: PUBLISHED,
    dateModified: PUBLISHED,
    readingMinutes: 4,
    intro:
      'Sweets are part of almost every moment of a Telugu wedding, from the engagement to the reception and the return gifts guests take home. Here is a simple way to plan wedding sweets that your guests will remember.',
    sections: [
      {
        heading: 'Start with traditional Telugu sweets',
        paragraphs: [
          'Traditional sweets make a wedding feel like home. Ariselu, Sunnundalu, Putharekulu and Bellam Gavvalu are long-standing Andhra favourites, and classics like Mysore Pak and Chandrakala are loved by guests of every age.',
          'Andhra specialities such as Kakinada Kaja and Pootharekulu add something special to the menu. If you would like these for your wedding, ask us about availability for your date.',
        ],
      },
      {
        heading: 'Balance the menu',
        paragraphs: ['A good wedding sweet menu has variety without being overwhelming. Consider mixing:'],
        list: [
          'Soft sweets and crisp or crunchy ones',
          'Jaggery-based and sugar-based sweets',
          'A sugar-free option for elders and guests watching their sugar (available for selected sweets)',
          'One or two showpiece specialities alongside familiar favourites',
        ],
      },
      {
        heading: 'Plan quantities for each event',
        paragraphs: [
          'Weddings often have several events: engagement, haldi, the wedding itself and the reception. List each event with its expected guest count, then decide whether sweets will be served, given in boxes, or both.',
          'Give the team a rough number in your enquiry. We can help you adjust quantities once we know the events and the menu.',
        ],
      },
      {
        heading: 'Return gifts and sweet boxes',
        paragraphs: [
          'Sweet boxes are a popular return gift at Telugu weddings. Decide how many families or guests will receive a box and what should go inside. Ask us about box options and assortments.',
          'We also make customised cakes and sweets, which can be a lovely centrepiece for the reception.',
        ],
      },
      {
        heading: 'Book early',
        paragraphs: [
          'Wedding seasons are busy. Share your wedding date and requirements as early as you can, so the team can confirm everything and you can tick sweets off your checklist.',
        ],
      },
    ],
    cta: { text: 'Planning wedding sweets in Vizag?', label: 'Enquire for Wedding Sweets', occasion: 'Wedding' },
    links: [
      { label: 'Bulk wedding sweet orders', path: '/bulk-orders' },
      { label: 'How bulk orders work', path: '/guides/how-to-place-a-bulk-sweet-order' },
      { label: 'Our sweets menu', path: '/sweets' },
    ],
  },
  {
    slug: 'corporate-gifting-sweets',
    title: 'Sweets for Corporate Gifting: A Practical Guide',
    seoTitle: 'Corporate Gifting Sweets: A Practical Guide',
    description:
      'Choosing sweets for corporate gifts in Visakhapatnam: which sweets travel well, sweet boxes per recipient, dietary choices and planning bulk office orders.',
    excerpt: 'Which sweets travel well, boxes per recipient, dietary choices and planning a company-wide order.',
    photo: STOCK_PHOTOS.assortedBox2,
    datePublished: PUBLISHED,
    dateModified: PUBLISHED,
    readingMinutes: 4,
    intro:
      'A box of traditional sweets is one of the warmest corporate gifts in India, whether it is for Diwali, Sankranti, a client thank-you or welcoming new employees. Here is how to plan corporate gifting sweets without last-minute stress.',
    sections: [
      {
        heading: 'When companies gift sweets',
        list: [
          'Festivals such as Diwali, Sankranti, Ugadi and Dasara',
          'Client and partner appreciation',
          'Employee milestones, promotions and onboarding',
          'Office celebrations, launches and team events',
        ],
      },
      {
        heading: 'Choose sweets that travel well',
        paragraphs: [
          'Corporate gifts often travel across the city or sit on a desk for a while before they are opened. Firmer sweets generally hold up better than very soft or syrupy ones. From our menu, Mysore Pak, Ariselu, Bellam Gavvalu and Sunnundalu are popular choices for gift boxes.',
          'Our team can suggest an assortment that suits how and when your gifts will be delivered.',
        ],
      },
      {
        heading: 'One box per recipient',
        paragraphs: [
          'The simplest plan is one sweet box per employee, client or family. Decide on one standard box for everyone, or a larger box for key clients. Ask us about box options and what can go inside.',
        ],
      },
      {
        heading: 'Think about dietary preferences',
        paragraphs: [
          'Include a sugar-free option where possible; it is available for selected sweets. All the sweets in our online menu are listed as vegetarian. For specific ingredient or allergen questions, please ask our team before ordering.',
        ],
      },
      {
        heading: 'Plan the logistics early',
        paragraphs: ['Festival seasons are busy for everyone. Share these details as early as you can:'],
        list: [
          'Number of boxes and the sweets you prefer',
          'Date you need them',
          'Pickup branch, or delivery locations to discuss',
          'A contact person and mobile number',
        ],
      },
      {
        heading: 'Get a quote',
        paragraphs: [
          'Send a bulk enquiry with "Corporate gifting" selected, or message us on WhatsApp. The team will confirm the sweets, packing and price before you book.',
        ],
      },
    ],
    cta: { text: 'Planning corporate gifts?', label: 'Get a Corporate Gifting Quote', occasion: 'Corporate gifting' },
    links: [
      { label: 'Bulk & corporate orders', path: '/bulk-orders' },
      { label: 'Festival sweets guide', path: '/guides/festival-sweets-andhra' },
      { label: 'Contact our team', path: '/contact' },
    ],
  },
  {
    slug: 'festival-sweets-andhra',
    title: 'Traditional Andhra Sweets for Festivals',
    seoTitle: 'Traditional Andhra Sweets for Festivals',
    description:
      'Which traditional Andhra sweets to share for Sankranti, Ugadi, Diwali and other festivals, and how to order festival sweets in bulk in Visakhapatnam.',
    excerpt: 'Sweets for Sankranti, Ugadi, Diwali and more, and how to order festival sweets in bulk.',
    photo: STOCK_PHOTOS.ariselu,
    datePublished: PUBLISHED,
    dateModified: PUBLISHED,
    readingMinutes: 3,
    intro:
      'In Andhra Pradesh, every festival has its sweets. Families prepare them at home, share them with neighbours and send boxes to friends and colleagues. Here is a quick guide to traditional festival sweets and how to order them in bulk.',
    sections: [
      {
        heading: 'Sankranti',
        paragraphs: [
          'Sankranti is the big sweets festival in Andhra. Ariselu are closely associated with it, along with Sunnundalu, Bellam Gavvalu and Putharekulu. These are among the most requested home foods in our menu.',
        ],
      },
      {
        heading: 'Ugadi',
        paragraphs: [
          'Ugadi, the Telugu New Year, is traditionally celebrated with Bobbatlu alongside Ugadi Pachadi. Ask your nearest branch when fresh Bobbatlu are available.',
        ],
      },
      {
        heading: 'Diwali',
        paragraphs: [
          'Diwali is the season of sweet boxes for family, friends, clients and colleagues. Classics like Mysore Pak, Chandrakala and dry fruit sweets are popular choices for gifting.',
        ],
      },
      {
        heading: 'Other festivals and poojas',
        paragraphs: [
          'Dasara, Vinayaka Chavithi, Sri Rama Navami and family poojas are also times when sweets are prepared, offered and shared. For larger gatherings, ordering in bulk saves a lot of time in the kitchen.',
        ],
      },
      {
        heading: 'Ordering festival sweets in bulk',
        paragraphs: [
          'Festival weeks are the busiest time for sweet shops. If you are ordering for a family gathering, a community event or a company, share your requirements early so the team can confirm everything before the rush.',
        ],
        list: ['The festival and date', 'Sweets and approximate quantity', 'Loose sweets or gift boxes', 'Pickup branch or delivery area'],
      },
    ],
    cta: { text: 'Ordering sweets for a festival?', label: 'Enquire for Festival Orders', occasion: 'Festival' },
    links: [
      { label: 'Festival bulk orders', path: '/bulk-orders' },
      { label: 'Home foods: Ariselu, Sunnundalu & more', path: '/sweets' },
      { label: 'Corporate gifting guide', path: '/guides/corporate-gifting-sweets' },
    ],
  },
];

export function guideBySlug(slug: string): Guide | undefined {
  return GUIDES.find((g) => g.slug === slug);
}
