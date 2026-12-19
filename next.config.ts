import './src/libs/Env';
import type { NextConfig } from 'next';
import createNextIntlPlugin from 'next-intl/plugin';

const baseConfig: NextConfig = {
  // The homepage is a single marketing page with no server at runtime: `next build`
  // writes a complete `out/` directory that any static host can serve.
  output: 'export',
  // Static hosts resolve `/en` to `/en/index.html` only when the path ends in a slash.
  trailingSlash: true,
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
  experimental: {
    // Clean up unused compilation work from memory and disk caches.
    turbopackGc: true,
    agentUpgrade: false,
  },
};

const nextConfig = createNextIntlPlugin('./src/libs/I18n.ts')(baseConfig);

export default nextConfig;
