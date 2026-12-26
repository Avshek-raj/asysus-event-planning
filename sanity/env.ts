// The Studio needs a syntactically valid project id even before you add a real one,
// so we fall back to a harmless placeholder. `hasSanity` tells the site whether to
// query Sanity or just show the built-in sample content.
const rawProjectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;

export const hasSanity = Boolean(rawProjectId);
export const projectId = rawProjectId || 'unset-project-id';
export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || 'production';
export const apiVersion = process.env.NEXT_PUBLIC_SANITY_API_VERSION || '2025-01-01';

/** True when building the static copy of the site for GitHub Pages. */
export const isStaticExport = process.env.NEXT_PUBLIC_STATIC_EXPORT === 'true';
