'use client';

import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { apiVersion, dataset, isStaticExport, projectId } from './sanity/env';
import { schemaTypes } from './sanity/schemaTypes';
import { structure } from './sanity/structure';

const SINGLETONS = ['siteSettings', 'siteImages'];
const BLOCKED_ACTIONS = ['unpublish', 'delete', 'duplicate'];

export default defineConfig({
  name: 'default',
  title: 'Website Manager',
  // The static site uses hash URLs (/studio/#/...), so the Studio's own routes start at the root.
  basePath: isStaticExport ? '/' : '/studio',
  projectId,
  dataset,
  apiVersion,
  plugins: [structureTool({ structure })],
  schema: {
    types: schemaTypes,
    // Hide the one-off documents from the global "Create new" menu: there is only ever one of each.
    templates: (templates) => templates.filter(({ schemaType }) => !SINGLETONS.includes(schemaType)),
  },
  document: {
    // These documents can be edited and published, but never deleted or duplicated.
    actions: (prev, { schemaType }) =>
      SINGLETONS.includes(schemaType)
        ? prev.filter(({ action }) => !(action && BLOCKED_ACTIONS.includes(action)))
        : prev,
  },
});
