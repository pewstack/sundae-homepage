import type { LocalePrefixMode } from 'next-intl/routing';
import { defineRouting } from 'next-intl/routing';

/**
 * A static export has no proxy to rewrite an unprefixed path onto a locale, so
 * every page lives under its own prefix and `/` is a redirect shim.
 */
const localePrefix: LocalePrefixMode = 'always';

export const routing = defineRouting({
  // The homepage is written for the communities Sundae is piloted with
  locales: ['en', 'sv'],
  localePrefix,
  defaultLocale: 'en',
});
