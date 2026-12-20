'use client';

import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { apiVersion, dataset, projectId } from './sanity/env';
import { schemaTypes } from './sanity/schemaTypes';
import { structure } from './sanity/structure';

const SINGLETONS = ['siteSettings'];
const BLOCKED_ACTIONS = ['unpublish', 'delete', 'duplicate'];

export default defineConfig({
  name: 'default',
  title: 'Website Manager',
  basePath: '/studio',
  projectId,
  dataset,
  apiVersion,
  plugins: [structureTool({ structure })],
  schema: {
    types: schemaTypes,
    // Hide "Site Settings" from the global "Create new" menu: there is only ever one.
    templates: (templates) => templates.filter(({ schemaType }) => !SINGLETONS.includes(schemaType)),
  },
  document: {
    // The settings document can be edited and published, but never deleted or duplicated.
    actions: (prev, { schemaType }) =>
      SINGLETONS.includes(schemaType)
        ? prev.filter(({ action }) => !(action && BLOCKED_ACTIONS.includes(action)))
        : prev,
  },
});
