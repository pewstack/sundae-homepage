/** Everything the homepage points at outside itself. */
export const siteLinks = {
  repository: 'https://github.com/pewstack/sundae',
  documentation: 'https://pewstack.github.io/sundae/',
  roadmap: 'https://pewstack.github.io/sundae/roadmap',
  architecture: 'https://pewstack.github.io/sundae/architecture',
  selfHosting: 'https://pewstack.github.io/sundae/self-hosting',
  designSystem: 'https://pewstack.github.io/sundae/design-system/',
  license: 'https://github.com/pewstack/sundae/blob/main/LICENSE',
} as const;

/** A band of the page the header links to. `SiteHeader` lists them in this order. */
export type SiteSection = 'approach' | 'apps' | 'roadmap' | 'design' | 'contribute';
