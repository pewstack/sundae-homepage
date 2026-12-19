<h1>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="public/brand/sundae-on-dark.svg">
    <img alt="Sundae" src="public/brand/sundae.svg" width="210">
  </picture>
</h1>

The public homepage for [Sundae](https://github.com/pewstack/sundae), an open source alternative to Planning Center built for churches.

It is a single page in English and Swedish, exported as static HTML by Next.js and served by any static host. It renders the product's own [First Light](https://pewstack.github.io/sundae/design-system/) design system, installed straight from the Sundae repository rather than copied here, so the homepage and the product never drift apart.

## Running it

```sh
mise run dev      # http://localhost:3000/en
mise run build    # writes out/
mise run preview  # serves out/ the way a static host would
```

The site has no server at runtime. `mise run build` writes a complete `out/` directory: `out/en/`, `out/sv/`, `sitemap.xml`, `robots.txt` and an `index.html` at the root that sends each visitor to their locale.

### Checks

```sh
mise run lint         # oxlint and oxfmt, through ultracite
mise run check:types  # tsc
mise run check:deps   # knip
mise run check:i18n   # every catalogue against the sources that use it
mise run test         # vitest
```

## How it is put together

| Concern | Where |
| --- | --- |
| The page and its sections | `src/components/` |
| Copy, in every locale | `src/locales/` |
| Routing, fonts, request config | `src/libs/` |
| Links off the site | `src/libs/Site.ts` |
| Tokens and the two local utilities | `src/styles/global.css` |

The conventions are Sundae's own: see [AGENTS.md](AGENTS.md) here and in the product repository.

### The design system

`@sundae/design-system` is installed as a git dependency of the Sundae repository, pinned to a commit by `pnpm-lock.yaml`. Two settings in `pnpm-workspace.yaml` make that possible, and both are explained there. To pick up design system changes:

```sh
pnpm update @sundae/design-system
```

Brand assets (the wordmark, the mark, the favicons and the hillside illustration) are files rather than code, so they are copied into `public/` from the product repository.

## Deployment

Pushing to `main` builds the site and publishes `out/` to GitHub Pages.

- Set the custom domain under **Settings → Pages**. GitHub keeps it; no `CNAME` file is needed in the repository.
- Set the repository variable `SITE_URL` to that origin, for example `https://sundae.church`. It is the canonical URL used in metadata, `sitemap.xml` and `robots.txt`. Without it the workflow falls back to the value in `mise.toml`, which is a placeholder until the domain is decided.
- Serving the site from a path rather than a domain root would additionally need `basePath` and `assetPrefix` in `next.config.ts`.

## License

AGPL-3.0, matching the product. See [the Sundae license](https://github.com/pewstack/sundae/blob/main/LICENSE).
