import { CogIcon } from '@sanity/icons/Cog';
import { defineArrayMember, defineField, defineType } from 'sanity';

export default defineType({
  name: 'siteSettings',
  title: 'Agency Info, Packages & Testimonials',
  type: 'document',
  icon: CogIcon,
  fields: [
    defineField({ name: 'agencyName', title: 'Agency name', type: 'string', validation: (rule) => rule.required() }),
    defineField({ name: 'tagline', title: 'Tagline', type: 'string', description: 'One short line shown under the name.' }),
    defineField({ name: 'phone', title: 'Phone number', type: 'string', description: 'Shown on the website. Example: +977 98XXXXXXXX' }),
    defineField({
      name: 'whatsappNumber',
      title: 'WhatsApp number',
      type: 'string',
      description: 'Digits only, with country code and no + or spaces. Example: 97798XXXXXXXX',
      validation: (rule) =>
        rule.required().regex(/^\d{10,15}$/, { name: 'WhatsApp number', invert: false }).error('Use digits only, e.g. 97798XXXXXXXX'),
    }),
    defineField({ name: 'email', title: 'Email', type: 'string', validation: (rule) => rule.email() }),
    defineField({ name: 'address', title: 'Office address', type: 'text', rows: 3 }),
    defineField({
      name: 'inquiryHours',
      title: 'Inquiry hours',
      type: 'string',
      description: 'Example: Sunday to Friday, 10:00 am – 6:00 pm',
    }),
    defineField({
      name: 'packages',
      title: 'Decoration packages',
      type: 'array',
      description: 'Shown on the Services page. Three packages look best (e.g. Essential, Signature, Luxury).',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'package',
          title: 'Package',
          fields: [
            defineField({ name: 'name', title: 'Package name', type: 'string', validation: (rule) => rule.required() }),
            defineField({
              name: 'startingPriceNPR',
              title: 'Starting price (NPR)',
              type: 'number',
              description: 'Numbers only. Example: 150000',
              validation: (rule) => rule.required().min(0),
            }),
            defineField({ name: 'description', title: 'Short description', type: 'text', rows: 3 }),
            defineField({
              name: 'features',
              title: 'What’s included',
              type: 'array',
              of: [defineArrayMember({ type: 'string' })],
              description: 'One line per item.',
            }),
            defineField({
              name: 'sampleImages',
              title: 'Package lookbook photos',
              type: 'array',
              description: 'Add up to four real setup photos for this package.',
              of: [
                defineArrayMember({
                  type: 'image',
                  title: 'Setup photo',
                  options: { hotspot: true },
                  fields: [
                    defineField({ name: 'caption', title: 'Caption', type: 'string' }),
                    defineField({ name: 'alt', title: 'Alt text', type: 'string' }),
                  ],
                }),
              ],
              validation: (rule) => rule.max(4).warning('Use up to four package lookbook photos.'),
            }),
            defineField({
              name: 'highlighted',
              title: 'Highlight as “Most loved”',
              type: 'boolean',
              initialValue: false,
            }),
          ],
          preview: {
            select: { title: 'name', price: 'startingPriceNPR', images: 'sampleImages' },
            prepare: ({ title, price, images }) => ({
              title,
              subtitle: [
                typeof price === 'number' ? `From NPR ${price.toLocaleString('en-IN')}` : 'Add a starting price',
                `${images?.length ?? 0} lookbook photos`,
              ].join(' · '),
            }),
          },
        }),
      ],
    }),
    defineField({
      name: 'serviceShowcase',
      title: 'Service lookbook',
      type: 'array',
      description: 'Photos shown on Services & Packages. Add a stage, mandap, entrance, function and corporate setup.',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'serviceShowcaseItem',
          title: 'Service photo',
          fields: [
            defineField({ name: 'title', title: 'Setup title', type: 'string', validation: (rule) => rule.required() }),
            defineField({ name: 'description', title: 'Short description', type: 'text', rows: 3 }),
            defineField({
              name: 'image',
              title: 'Setup photo',
              type: 'image',
              options: { hotspot: true },
              fields: [defineField({ name: 'alt', title: 'Alt text', type: 'string' })],
            }),
            defineField({
              name: 'packageTag',
              title: 'Package tag',
              type: 'string',
              options: {
                list: ['Essential', 'Signature', 'Luxury', 'Custom'].map((value) => ({ title: value, value })),
              },
            }),
            defineField({
              name: 'startingPriceHint',
              title: 'Starting price hint',
              type: 'string',
              description: 'Optional. Example: From NPR 65,000',
            }),
          ],
          preview: {
            select: { title: 'title', subtitle: 'packageTag', media: 'image' },
            prepare: ({ title, subtitle, media }) => ({
              title,
              subtitle: subtitle ? `${subtitle} package` : 'Custom setup',
              media,
            }),
          },
        }),
      ],
    }),
    defineField({
      name: 'testimonials',
      title: 'Client testimonials',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'testimonial',
          title: 'Testimonial',
          fields: [
            defineField({ name: 'clientName', title: 'Client name', type: 'string', validation: (rule) => rule.required() }),
            defineField({ name: 'eventType', title: 'Event type', type: 'string', description: 'Example: Wedding, Corporate gala' }),
            defineField({ name: 'quote', title: 'Quote', type: 'text', rows: 4, validation: (rule) => rule.required() }),
          ],
          preview: { select: { title: 'clientName', subtitle: 'eventType' } },
        }),
      ],
    }),
  ],
  preview: {
    prepare: () => ({ title: 'Agency Info, Packages & Testimonials' }),
  },
});
