import type { KnipConfig } from 'knip';

const config: KnipConfig = {
  // Augments the next-intl module rather than being imported anywhere
  ignore: ['src/types/I18n.ts'],
  compilers: {
    css: (text: string) => [...text.matchAll(/(?<=@)import[^;]+/gu)].join('\n'),
  },
  treatConfigHintsAsErrors: true,
};

export default config;
