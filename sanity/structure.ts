import { CogIcon } from '@sanity/icons/Cog';
import { ImagesIcon } from '@sanity/icons/Images';
import type { StructureResolver } from 'sanity/structure';

// A deliberately tiny left-hand menu: two items, nothing else.
export const structure: StructureResolver = (S) =>
  S.list()
    .title('Website Manager')
    .items([
      S.listItem()
        .title('Agency Info, Packages & Testimonials')
        .id('siteSettings')
        .icon(CogIcon)
        .child(S.document().schemaType('siteSettings').documentId('siteSettings').title('Agency Info, Packages & Testimonials')),
      S.divider(),
      S.listItem()
        .title('Planned Events & Portfolio')
        .id('eventDiary')
        .icon(ImagesIcon)
        .child(S.documentTypeList('eventDiary').title('Planned Events & Portfolio')),
    ]);
