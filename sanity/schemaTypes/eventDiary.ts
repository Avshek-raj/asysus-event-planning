import { ImagesIcon } from '@sanity/icons/Images';
import { defineArrayMember, defineField, defineType } from 'sanity';
import PhotoArrayInput from '../components/PhotoArrayInput';

export const EVENT_CATEGORIES = ['Wedding', 'Mandap & Stage', 'Haldi & Mehendi', 'Corporate & Private'];

export default defineType({
  name: 'eventDiary',
  title: 'Planned Event / Portfolio',
  type: 'document',
  icon: ImagesIcon,
  fields: [
    defineField({
      name: 'title',
      title: 'Event title',
      type: 'string',
      description: 'Example: Asmi & Shashank’s Wedding',
      validation: (rule) => rule.required().error('Please add a title.'),
    }),
    defineField({
      name: 'slug',
      title: 'Web address',
      type: 'slug',
      description: 'Click “Generate”. This becomes the page link, e.g. /work/asmi-and-shashank.',
      options: { source: 'title', maxLength: 96 },
      validation: (rule) => rule.required().error('Click “Generate” to create the web address.'),
    }),
    defineField({
      name: 'category',
      title: 'Category',
      type: 'string',
      options: {
        list: EVENT_CATEGORIES.map((c) => ({ title: c, value: c })),
        layout: 'dropdown',
      },
    }),
    defineField({
      name: 'venue',
      title: 'Venue',
      type: 'string',
      description: 'Example: Gokarna Forest Resort, Kathmandu',
    }),
    defineField({ name: 'eventDate', title: 'Event date', type: 'date' }),
    defineField({
      name: 'featured',
      title: 'Show on Homepage',
      type: 'boolean',
      description: 'Tick this to show the event in the “Featured Events” section on the homepage.',
      initialValue: false,
    }),
    defineField({
      name: 'coverImage',
      title: 'Cover photo',
      type: 'image',
      description: 'The main photo shown on cards. Drag the circle to choose the focus point.',
      options: { hotspot: true },
      validation: (rule) => rule.required().error('Please upload a cover photo.'),
    }),
    defineField({
      name: 'story',
      title: 'Short story / summary',
      type: 'text',
      rows: 4,
      description: 'Two or three sentences about the couple or client and what you created.',
    }),
    defineField({
      name: 'gallery',
      title: 'Photo gallery',
      type: 'array',
      description: 'Click “Upload photos” and select many at once, or drag them in. Every photo appears on the event’s page. Optionally set a “Photo type” so each photo appears under the right filter on the Our Work page and in the Services lookbook.',
      options: { layout: 'grid' },
      components: { input: PhotoArrayInput },
      of: [
        defineArrayMember({
          type: 'image',
          options: { hotspot: true },
          fields: [
            defineField({
              name: 'tag',
              title: 'Photo type (optional)',
              type: 'string',
              options: {
                list: ['Mandap', 'Stage', 'Entrance', 'Haldi & Mehendi', 'Corporate'].map((t) => ({ title: t, value: t })),
              },
            }),
            defineField({
              name: 'alt',
              title: 'Short description (optional)',
              type: 'string',
            }),
          ],
        }),
      ],
    }),
  ],
  orderings: [
    { title: 'Event date, newest first', name: 'dateDesc', by: [{ field: 'eventDate', direction: 'desc' }] },
  ],
  preview: {
    select: { title: 'title', subtitle: 'venue', media: 'coverImage' },
  },
});
