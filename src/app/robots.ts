import type { MetadataRoute } from 'next';
import { getAssetPath, getBaseUrl } from '@/utils/Helpers';

// A static export writes this file at build time rather than serving it per request.
export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: '*',
      allow: '/',
    },
    sitemap: `${getBaseUrl()}${getAssetPath('/sitemap.xml')}`,
  };
}
