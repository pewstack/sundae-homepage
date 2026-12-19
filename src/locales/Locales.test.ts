import { describe, expect, it } from 'vitest';
import en from './en.json';
import fr from './fr.json';
import { loadMessages } from './index';

type Catalogue = Record<string, Record<string, string>>;

function listKeys(catalogue: Catalogue) {
  return Object.entries(catalogue)
    .flatMap(([namespace, messages]) => Object.keys(messages).map((key) => `${namespace}.${key}`))
    .toSorted();
}

describe('locales', () => {
  it('covers the same keys in every locale', () => {
    expect(listKeys(fr)).toStrictEqual(listKeys(en));
  });

  it('leaves no message empty', () => {
    const empty = Object.entries<Catalogue>({ en, fr }).flatMap(([locale, catalogue]) =>
      listKeys(catalogue)
        .filter((key) => {
          const [namespace, message] = key.split('.');

          return !catalogue[namespace ?? '']?.[message ?? '']?.trim();
        })
        .map((key) => `${locale}.${key}`),
    );

    expect(empty).toStrictEqual([]);
  });
});

describe(loadMessages, () => {
  it('returns the catalogue of a bundled locale', async () => {
    await expect(loadMessages('fr')).resolves.toStrictEqual(fr);
  });

  it('rejects a locale with no catalogue', async () => {
    await expect(loadMessages('de')).rejects.toThrow('No translations bundled for locale "de"');
  });
});
