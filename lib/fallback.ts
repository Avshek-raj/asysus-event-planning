import type { EventDiary, SanityImage, SiteSettings } from './types';

// Sample content shown until the first real entries are added in the Studio.
// Replace the phone / WhatsApp numbers by filling in "Agency Info" in /studio.

export const fallbackSettings: SiteSettings = {
  agencyName: 'Utsav Atelier',
  tagline: 'Weddings and celebrations, designed in Kathmandu.',
  phone: '+977 98XXXXXXXX',
  whatsappNumber: '97798XXXXXXXX',
  email: 'hello@example.com',
  address: 'New Baneshwor, Kathmandu 44600, Nepal',
  inquiryHours: 'Sunday to Friday, 10:00 am – 6:00 pm',
  packages: [
    {
      _key: 'essential',
      name: 'Essential',
      startingPriceNPR: 85000,
      description: 'A graceful setup for intimate ceremonies and single-day functions.',
      features: [
        'Entrance and welcome décor',
        'Floral mandap or simple stage backdrop',
        'Aisle styling and guest seating accents',
        'On-site setup and teardown crew',
      ],
      sampleImages: [
        { _key: 'essential-stage', caption: 'Intimate Floral Stage', alt: 'Placeholder for an intimate floral stage' },
        { _key: 'essential-entrance', caption: 'Welcome Entrance', alt: 'Placeholder for a wedding welcome entrance' },
      ],
      highlighted: false,
    },
    {
      _key: 'signature',
      name: 'Signature',
      startingPriceNPR: 225000,
      description: 'Our most requested package: a complete design for the main wedding day.',
      features: [
        'Custom mandap and stage design',
        'Themed entrance with floral arch',
        'Table centrepieces and lounge styling',
        'Lighting design and photo corner',
        'Dedicated event coordinator on the day',
      ],
      sampleImages: [
        { _key: 'signature-mandap', caption: 'Signature Mandap', alt: 'Placeholder for a signature mandap' },
        { _key: 'signature-stage', caption: 'Floral Reception Stage', alt: 'Placeholder for a floral reception stage' },
      ],
      highlighted: true,
    },
    {
      _key: 'luxury',
      name: 'Luxury',
      startingPriceNPR: 550000,
      description: 'Multi-day, fully bespoke décor with premium florals and lighting.',
      features: [
        'Bespoke concept and 3D stage preview',
        'Premium imported and fresh florals',
        'Décor for every function, from mehendi to reception',
        'Grand entrance, mandap, stage and dining styling',
        'Full planning team and vendor coordination',
      ],
      sampleImages: [
        { _key: 'luxury-stage', caption: 'Luxury Reception Stage', alt: 'Placeholder for a luxury reception stage' },
        { _key: 'luxury-entrance', caption: 'Grand Floral Entrance', alt: 'Placeholder for a grand floral entrance' },
      ],
      highlighted: false,
    },
  ],
  serviceShowcase: [
    {
      _key: 'showcase-wedding',
      title: 'Wedding Functions',
      description: 'A considered design story connecting every ceremony, celebration and reception.',
      packageTag: 'Luxury',
    },
    {
      _key: 'showcase-stage',
      title: 'Floral & Stage Decor',
      description: 'Reception stages and floral backdrops shaped around your venue, colours and celebration.',
      packageTag: 'Signature',
    },
    {
      _key: 'showcase-mandap',
      title: 'Mandap Styling',
      description: 'Thoughtful ceremony mandaps that bring fresh florals and family traditions together.',
      packageTag: 'Luxury',
    },
    {
      _key: 'showcase-functions',
      title: 'Mehendi & Haldi',
      description: 'Colourful canopies, marigolds and relaxed seating for joyful daytime functions.',
      packageTag: 'Essential',
    },
    {
      _key: 'showcase-entrance',
      title: 'Wedding Entrances',
      description: 'A warm first impression, from floral arches to a fully styled guest arrival.',
      packageTag: 'Signature',
    },
    {
      _key: 'showcase-corporate',
      title: 'Corporate Setups',
      description: 'Polished stages, branded entrances and lighting for launches, galas and company events.',
      packageTag: 'Custom',
    },
  ],
  testimonials: [
    {
      _key: 't1',
      clientName: 'Asmi & Shashank',
      eventType: 'Wedding',
      quote:
        'Every detail matched what we had imagined, and our families were stunned when they walked into the mandap. We barely had to worry about anything on the day.',
    },
    {
      _key: 't2',
      clientName: 'Priyanka Shrestha',
      eventType: 'Mehendi & Haldi',
      quote:
        'The team listened carefully, suggested ideas we would never have thought of, and still stayed within our budget. The marigold setup was beautiful.',
    },
    {
      _key: 't3',
      clientName: 'Himalayan Trade Forum',
      eventType: 'Corporate gala',
      quote:
        'Professional, calm and on time. Our guests kept asking who had designed the stage and lighting.',
    },
  ],
};

const photos = (prefix: string, tags: (string | undefined)[]): SanityImage[] =>
  tags.map((tag, index) => ({ _key: `${prefix}-${index}`, tag: tag ?? null, alt: null }));

export const fallbackEvents: EventDiary[] = [
  {
    _id: 'sample-asmi-shashank',
    title: 'Asmi & Shashank’s Wedding',
    slug: 'asmi-and-shashank',
    category: 'Wedding',
    venue: 'Gokarna Forest Resort, Kathmandu',
    eventDate: '2025-11-22',
    featured: true,
    story:
      'A forest-edge ceremony with a cascading white and blush floral mandap, a lantern-lit aisle and a reception stage framed in dried pampas. Sample content: replace it from the Studio.',
    gallery: photos('asmi', ['Mandap', 'Stage', 'Entrance', 'Mandap', undefined, 'Stage', 'Entrance', undefined]),
    isSample: true,
  },
  {
    _id: 'sample-marigold-mehendi',
    title: 'Marigold Mehendi for Priyanka',
    slug: 'marigold-mehendi-priyanka',
    category: 'Haldi & Mehendi',
    venue: 'Garden venue, Budhanilkantha',
    eventDate: '2025-10-18',
    featured: true,
    story:
      'A sun-soaked afternoon of marigold canopies, floor cushions and hand-painted signage for a family of two hundred.',
    gallery: photos('marigold', ['Haldi & Mehendi', 'Haldi & Mehendi', 'Entrance', 'Haldi & Mehendi', undefined, 'Haldi & Mehendi']),
    isSample: true,
  },
  {
    _id: 'sample-heritage-mandap',
    title: 'A Heritage Courtyard Mandap',
    slug: 'heritage-courtyard-mandap',
    category: 'Mandap & Stage',
    venue: 'Heritage courtyard, Patan',
    eventDate: '2025-09-06',
    featured: true,
    story:
      'A traditional Newari courtyard dressed in deep red, brass and fresh jasmine, with a mandap designed to respect the architecture around it.',
    gallery: photos('heritage', ['Mandap', 'Mandap', 'Stage', 'Entrance', undefined, 'Mandap']),
    isSample: true,
  },
  {
    _id: 'sample-product-launch',
    title: 'Annual Gala Evening',
    slug: 'annual-gala-evening',
    category: 'Corporate & Private',
    venue: 'Convention hall, Baneshwor, Kathmandu',
    eventDate: '2025-08-14',
    featured: false,
    story:
      'A black-tie corporate gala for 350 guests with a sculpted stage, branded entrance and warm uplighting throughout the hall.',
    gallery: photos('gala', ['Corporate', 'Stage', 'Entrance', 'Corporate', undefined]),
    isSample: true,
  },
  {
    _id: 'sample-engagement',
    title: 'Evening Engagement at the Terrace',
    slug: 'evening-engagement-terrace',
    category: 'Wedding',
    venue: 'Rooftop terrace, Lazimpat, Kathmandu',
    eventDate: '2025-07-26',
    featured: false,
    story: 'An intimate ring ceremony for sixty guests under fairy lights, with a ceremony arch of eucalyptus and white roses.',
    gallery: photos('engagement', ['Stage', 'Entrance', undefined, 'Stage']),
    isSample: true,
  },
  {
    _id: 'sample-sangeet',
    title: 'Sangeet Night in Bhaktapur',
    slug: 'sangeet-night-bhaktapur',
    category: 'Mandap & Stage',
    venue: 'Heritage venue, Bhaktapur',
    eventDate: '2025-06-12',
    featured: false,
    story: 'A music-filled evening with a layered, mirror-and-brass stage, hanging florals and a dance floor lit like a courtyard festival.',
    gallery: photos('sangeet', ['Stage', 'Stage', 'Mandap', undefined]),
    isSample: true,
  },
];
