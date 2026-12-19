# AGENTS

## Layout
A single Next.js app at the repository root, exported as static HTML. All source lives under `src/`; the root holds configuration only.
- `src/app/[locale]/` is the route: one layout, one page, no second route. `src/app/robots.ts` and `src/app/sitemap.ts` are metadata routes and both need `export const dynamic = 'force-static'`.
- `src/components/` holds the page: `SiteHeader`, the six sections, `SiteFooter`. One file per section, named `<Thing>Section.tsx`, each wrapped in `PageSection`.
- `src/libs/` holds routing, fonts, request config, env and the outbound links. `src/utils/Helpers.ts` holds URL helpers. `src/locales/` holds the catalogues.
- `@/` resolves inside `src/`. The design system is reached as `@sundae/design-system/...`.

## The design system
`@sundae/design-system` is a git dependency of the Sundae repository, pinned by the lockfile and transpiled by Next. Never copy a component out of it.
- Import components from `@sundae/design-system/components/<name>` and `cn` from `@sundae/design-system/lib/utils`.
- `src/styles/global.css` imports `@sundae/design-system/theme.css` and registers the package with `@source`, because automatic class detection does not reach into `node_modules`. A new design system import may need a new `@source` line.
- Prefer `buttonVariants` on an `<a>` over `<Button asChild>`: the page ships no client components, and `asChild` pulls one in.
- Brand assets live in `public/brand/` and are copied from the product repository; everything else comes from the package.
- The design rules themselves are in `DESIGN.md` in the product repository. Follow it: accents name an app, the wordmark stays pine on light surfaces, labels are sentence case.

## Static export
`output: 'export'` with `trailingSlash: true`. There is no server, no proxy and no image optimizer.
- No middleware, no route handlers, no server actions, no dynamic params beyond `[locale]`.
- `public/index.html` is the root locale shim. It is hand-written because no Next route may own `/`.
- Every outbound link is absolute; every in-page link is a `#section` anchor.

## Principles
- Clarity and consistency over cleverness. Minimal changes. Match existing patterns.
- Keep components short; break down when it improves structure.
- TypeScript everywhere; no `any` unless isolated and necessary.
- No unnecessary `try/catch`. Avoid casting; use narrowing.
- Named exports only (no default exports, except Next.js pages and metadata routes).
- Absolute imports via `@/` unless same directory.
- Zod type-only: `import type * as z from 'zod';`.
- Options object for 3+ params, optional flags, or ambiguous args.

## Commands
Only these `mise run` tasks: `dev`, `build`, `preview`, `lint`, `check:types`, `check:deps`, `check:i18n`, `test`, `clean`.

## Git Commits
Conventional Commits: `type: summary` without scope. The summary should be a short, specific sentence that explains what changed and where or why, not a vague phrase. Types: `feat|fix|docs|style|refactor|perf|test|build|ci|chore|revert`. `BREAKING CHANGE:` footer when needed.

## Env
All env vars validated in `src/libs/Env.ts`; never read `process.env` directly. Only `NEXT_PUBLIC_SITE_URL` exists, and it is required in production.

## Styling
Tailwind v4 utility classes and the semantic utilities from the theme. Responsive. No unnecessary classes. A handful of local component classes live in `src/styles/global.css`; add one only when a pattern repeats, and set an app accent by putting the accent variable on the container, as in `[--app-accent:var(--color-app-songs)]`, rather than passing a colour through props.

## React
- Everything is a Server Component. Do not add `'use client'`: it would ship JavaScript for a page that needs none.
- No `useMemo`/`useCallback`. Avoid `useEffect`.
- Single `props` param with inline type; access as `props.foo` (no destructuring).
- Use `React.ReactNode`, not `ReactNode`.

## i18n (next-intl)
- Never hard-code user-visible strings. The page namespace is `HomePage`; the chrome uses `SiteHeader`, `SiteFooter` and `LocaleSwitcher`.
- `en` and `sv` both ship. A key added to one catalogue is added to both, and `mise run test` fails if they diverge.
- Call `t('literal_key')` so `mise run check:i18n` can see it. Where a list needs translated entries, build the array with literal calls inside the component rather than deriving keys from data.
- Context-specific keys (`hero_title`, `app_songs_body`). Sentence case.

## JSDoc
- Start each block with `/**` directly above the symbol.
- Short, sentence-case, present-tense description of intent.
- Order: description → `@param` → `@returns` → `@throws` (only if it can throw). A one-line `/** … */` on a function fails lint: use `//` or write the full block.

## Tests
- `*.test.ts` beside the implementation, run by Vitest in Node.
- Top `describe` = subject; nested `describe` to group scenarios or contexts.
- `it` titles: short, third-person present, `verb + object + context`. Sentence case, no period.
- Omit "should/works/handles/checks/validates". State what, not how.
