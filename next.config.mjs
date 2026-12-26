// GitHub Pages can only serve static files, so the Pages workflow sets GITHUB_PAGES=true
// to build a static copy of the site into `out/`. Everywhere else (local dev, Vercel) nothing changes.
const isStaticExport = process.env.GITHUB_PAGES === 'true';

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [{ protocol: 'https', hostname: 'cdn.sanity.io' }],
    unoptimized: isStaticExport,
  },
  env: { NEXT_PUBLIC_STATIC_EXPORT: isStaticExport ? 'true' : '' },
  ...(isStaticExport && {
    output: 'export',
    trailingSlash: true,
    // Project sites live under /<repository>; empty when a custom domain is used.
    basePath: process.env.PAGES_BASE_PATH || '',
  }),
};

export default nextConfig;
