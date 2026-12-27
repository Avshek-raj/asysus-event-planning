import { ImageIcon } from '@sanity/icons/Image';
import { defineArrayMember, defineField, defineType } from 'sanity';
import { LOOKBOOK_SLOTS } from '@/lib/lookbook';
import PhotoArrayInput from '../components/PhotoArrayInput';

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
    { name: 'brand', title: 'Company logo' },
    { name: 'home', title: 'Home page' },
    { name: 'about', title: 'About page' },
    {
      name: 'services',
      title: 'Services page: lookbook',
      description: 'A card only appears on the website once it has a photo. Clicking a card shows its “more photos”, plus matching photos from Planned Events.',
    },
  ],
  fields: [
    defineField({
      name: 'logo',
      title: 'Logo',
      type: 'image',
      fieldset: 'brand',
      description:
        'Shown in the menu bar. Use a PNG or SVG with a transparent background. Empty space around a PNG is removed automatically. If empty, the agency name is shown as text.',
      options: { hotspot: true },
    }),
    defineField({
      name: 'logoLight',
      title: 'Logo for dark backgrounds (optional)',
      type: 'image',
      fieldset: 'brand',
      description: 'A light version for the footer and the top of the home page. Use a PNG with a transparent background, or it shows as a box. If empty, your logo is shown in white there.',
      options: { hotspot: true },
    }),
    defineField({
      name: 'browserIcon',
      title: 'Browser tab icon (optional)',
      type: 'image',
      fieldset: 'brand',
      description: 'A small square symbol, such as just the “A”.',
      options: { hotspot: true },
    }),
    defineField({
      name: 'homeHero',
      title: 'Opening photo',
      type: 'image',
      fieldset: 'home',
      description:
        'The first full-width photo behind the headline when the website opens. A wide photo works best. If empty, the first homepage event’s cover photo is used.',
      options: { hotspot: true },
    }),
    defineField({
      name: 'homeHeroMore',
      title: 'More opening photos (slideshow)',
      type: 'array',
      fieldset: 'home',
      description:
        'Add photos here to turn the opening photo into a slideshow. They play after the opening photo; drag to change the order. Three to six wide photos work best.',
      options: { layout: 'grid' },
      components: { input: PhotoArrayInput },
      of: [defineArrayMember({ type: 'image', options: { hotspot: true } })],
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
    ...LOOKBOOK_SLOTS.flatMap((slot) => [
      defineField({
        name: slot.field,
        title: slot.title,
        type: 'image',
        fieldset: 'services',
        description: `The photo on the “${slot.title}” card.`,
        options: { hotspot: true },
        fields: [altField],
      }),
      defineField({
        name: `${slot.field}More`,
        title: `${slot.title}: more photos (optional)`,
        type: 'array',
        fieldset: 'services',
        description: `Shown when a visitor clicks the “${slot.title}” card.`,
        options: { layout: 'grid' },
        components: { input: PhotoArrayInput },
        of: [defineArrayMember({ type: 'image', options: { hotspot: true }, fields: [altField] })],
      }),
    ]),
  ],
  preview: {
    select: { media: 'homeHero' },
    prepare: ({ media }) => ({ title: 'Website Images', media }),
  },
});
