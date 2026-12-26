import type { ServiceShowcaseItem } from './types';

/** The fixed Services lookbook cards. Each has its own upload box in "Website Images" in the Studio. */
export const LOOKBOOK_SLOTS = [
  {
    field: 'lookbookWedding',
    title: 'Wedding Functions',
    description: 'A considered design story connecting every ceremony, celebration and reception.',
    packageTag: 'Luxury',
  },
  {
    field: 'lookbookStage',
    title: 'Floral & Stage Decor',
    description: 'Reception stages and floral backdrops shaped around your venue, colours and celebration.',
    packageTag: 'Signature',
  },
  {
    field: 'lookbookMandap',
    title: 'Mandap Styling',
    description: 'Thoughtful ceremony mandaps that bring fresh florals and family traditions together.',
    packageTag: 'Luxury',
  },
  {
    field: 'lookbookMehendi',
    title: 'Mehendi & Haldi',
    description: 'Colourful canopies, marigolds and relaxed seating for joyful daytime functions.',
    packageTag: 'Essential',
  },
  {
    field: 'lookbookEntrance',
    title: 'Wedding Entrances',
    description: 'A warm first impression, from floral arches to a fully styled guest arrival.',
    packageTag: 'Signature',
  },
  {
    field: 'lookbookCorporate',
    title: 'Corporate Setups',
    description: 'Polished stages, branded entrances and lighting for launches, galas and company events.',
    packageTag: 'Custom',
  },
] as const satisfies readonly (Omit<ServiceShowcaseItem, 'image'> & { field: string })[];

export type LookbookField = (typeof LOOKBOOK_SLOTS)[number]['field'];
