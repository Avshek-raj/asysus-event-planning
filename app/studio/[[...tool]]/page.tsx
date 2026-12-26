import { NextStudio } from 'next-sanity/studio';
import config from '@/sanity.config';
import { isStaticExport } from '@/sanity/env';

export const dynamic = 'force-static';

export { metadata, viewport } from 'next-sanity/studio';

// Only /studio itself is prerendered; the Studio handles its own routes in the browser.
export function generateStaticParams() {
  return [{ tool: [] }];
}

export default function StudioPage() {
  return <NextStudio config={config} history={isStaticExport ? 'hash' : undefined} />;
}
  