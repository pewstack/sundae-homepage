import { describe, expect, it } from 'vitest';
import { getLocaleAlternates, getLocalePath, getLocaleUrl } from './Helpers';

describe(getLocalePath, () => {
  it('prefixes the locale and keeps a trailing slash', () => {
    expect(getLocalePath('fr')).toBe('/fr/');
  });
});

describe(getLocaleUrl, () => {
  it('builds an absolute url from the configured origin', () => {
    expect(getLocaleUrl('en')).toBe('http://localhost:3000/en/');
  });
});

describe(getLocaleAlternates, () => {
  it('lists one url per configured locale', () => {
    expect(getLocaleAlternates()).toStrictEqual({
      en: 'http://localhost:3000/en/',
      fr: 'http://localhost:3000/fr/',
    });
  });
});
