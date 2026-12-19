import type { MetadataRoute } from 'next';
import { routing } from '@/libs/I18nRouting';
import { getLocaleAlternates, getLocaleUrl } from '@/utils/Helpers';

// A static export writes this file at build time rather than serving it per request.
export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  return routing.locales.map((locale) => ({
    url: getLocaleUrl(locale),
    lastModified: new Date(),
    alternates: {
      languages: getLocaleAlternates(),
    },
  }));
}
