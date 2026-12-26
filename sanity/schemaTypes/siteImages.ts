import { ImageIcon } from '@sanity/icons/Image';
import { defineField, defineType } from 'sanity';
import { LOOKBOOK_SLOTS } from '@/lib/lookbook';

const altField = defineField({
  name: 'alt',
  title: 'Short description (optional)',
  type: 'string',
  description: 'Read aloud to visitors who cannot see the photo.',
});

export default defineType({
  name: 'siteImages',
  title: 'Website Images',
  type: 'document',
  icon: ImageIcon,
  fieldsets: [
    { name: 'home', title: 'Home page' },
    { name: 'about', title: 'About page' },
    {
      name: 'services',
      title: 'Services page: lookbook',
      description: 'One photo per card. A card only appears on the website once it has a photo.',
    },
  ],
  fields: [
    defineField({
      name: 'homeHero',
      title: 'Large opening photo',
      type: 'image',
      fieldset: 'home',
      description:
        'The full-width photo behind the headline when the website opens. A wide photo works best. If empty, the first homepage event’s cover photo is used.',
      options: { hotspot: true },
    }),
    defineField({
      name: 'aboutStory',
      title: '“Our story” photo',
      type: 'image',
      fieldset: 'about',
      description: 'The arched photo beside “Our story”. A tall photo works best. Hidden while empty.',
      options: { hotspot: true },
      fields: [altField],
    }),
    ...LOOKBOOK_SLOTS.map((slot) =>
      defineField({
        name: slot.field,
        title: slot.title,
        type: 'image',
        fieldset: 'services',
        description: `The photo on the “${slot.title}” card.`,
        options: { hotspot: true },
        fields: [altField],
      }),
    ),
  ],
  preview: {
    select: { media: 'homeHero' },
    prepare: ({ media }) => ({ title: 'Website Images', media }),
  },
});
