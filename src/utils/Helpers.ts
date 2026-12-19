import { Env } from '@/libs/Env';
import { routing } from '@/libs/I18nRouting';

/**
 * Resolves the canonical origin of the site, without a trailing slash.
 * @returns The origin the deployed site is served from.
 */
export function getBaseUrl() {
  return Env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';
}

/**
 * Prefixes a root-relative path with the configured base path.
 *
 * Next only rewrites paths that go through its own routing (`next/link`, generated
 * pages); hand-written strings such as `next/image` sources and metadata icons need
 * this to resolve once the export is mounted under a path instead of the domain root.
 * @param path The root-relative path, starting with a slash.
 * @returns The path, prefixed with the base path when one is configured.
 */
export function getAssetPath(path: string) {
  return `${Env.NEXT_PUBLIC_BASE_PATH ?? ''}${path}`;
}

/**
 * Builds the site-relative path of the page in one locale.
 *
 * Every locale is prefixed and every path ends in a slash, because a static
 * host resolves `/sv/` to `/sv/index.html` and has no proxy to rewrite the rest.
 * @param locale The locale the path belongs to.
 * @returns The path, starting and ending with a slash.
 */
export function getLocalePath(locale: string) {
  return getAssetPath(`/${locale}/`);
}

/**
 * Builds the absolute URL of the page in one locale.
 * @param locale The locale the URL belongs to.
 * @returns The absolute URL.
 */
export function getLocaleUrl(locale: string) {
  return `${getBaseUrl()}${getLocalePath(locale)}`;
}

/**
 * Lists every locale's URL for the page, keyed by locale.
 * @returns A map from locale to absolute URL, usable as metadata alternates.
 */
export function getLocaleAlternates() {
  return Object.fromEntries(routing.locales.map((locale) => [locale, getLocaleUrl(locale)]));
}
