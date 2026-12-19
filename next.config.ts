import './src/libs/Env';
import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';
import { routing } from './src/libs/I18nRouting';

const baseConfig: NextConfig = {
  // The homepage is a single marketing page with no server at runtime: `next build`
  // writes a complete `out/` directory that any static host can serve.
  output: 'export',
  // Static hosts resolve `/en` to `/en/index.html` only when the path ends in a slash.
  trailingSlash: true,
  // Unset at the domain root (the production custom domain); set to `/sundae-homepage`
  // when the export is mounted under a GitHub Pages project path instead.
  ...(process.env.NEXT_PUBLIC_BASE_PATH && { basePath: process.env.NEXT_PUBLIC_BASE_PATH }),
  images: {
    // There is no image optimizer behind a static export.
    unoptimized: true,
  },
  // The design system ships TypeScript sources rather than a build output
  transpilePackages: ['@sundae/design-system'],
  poweredByHeader: false,
  reactStrictMode: true,
  devIndicators: {
    position: 'bottom-right',
  },
  // Don't let the Next.js CLI auto-write agent instructions into AGENTS.md on every `next dev`/`next build`.
  agentRules: false,
  // On a static host `public/index.html` answers `/`, but `next dev` matches the
  // router first and nothing owns the root, so point it at the default locale.
  // Only while developing: an export drops redirects and warns about them.
  ...(process.env.NODE_ENV === 'development' && {
    // oxlint-disable-next-line require-await -- Next.js only accepts a promise here
    redirects: async () => [
      { source: '/', destination: `/${routing.defaultLocale}`, permanent: false },
    ],
  }),
  experimental: {
    // Clean up unused compilation work from memory and disk caches.
    turbopackGc: true,
    agentUpgrade: false,
  },
};

const nextConfig = createNextIntlPlugin('./src/libs/I18n.ts')(baseConfig);

export default nextConfig;
