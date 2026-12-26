# Conventions

The tools, the rules lint enforces, CI, versions and deploys. They follow `lume-console`'s, except
where a static site with no JavaScript in the browser differs. What every lume repo follows is in
`lume-backlog`'s Engineering conventions.

| Piece | Choice |
|---|---|
| Runtime and packages | Node 26 LTS, pnpm |
| Language | TypeScript, `strict` |
| Site | Astro, static output (`output: 'static'`), with no client-side JavaScript: no island, no `<script>` |
| Texts | Markdown, Astro's content collections, rendered by the `unified()` processor from `@astrojs/markdown-remark`, for its remark and rehype plugins (see `patterns/texts.md`) |
| The root's redirect | A Cloudflare Pages Function, `functions/index.ts`, the only code that runs on a request (see `patterns/language.md`) |
| Tokens | `@cantilevr/lume-tokens`, as CSS variables, and its breakpoint as a custom media query, `@media (--breakpoint-md)` |
| Custom media | `postcss-custom-media` compiles `@media (--breakpoint-md)` to its width, since browsers don't read custom media yet; `@csstools/postcss-global-data` gives it the tokens' `tokens.css`, so a component's `<style>` needn't import it (`postcss.config.js`) |
| Font | Geist, from `@fontsource-variable/geist`, bundled with the site |
| Search engines | `@astrojs/sitemap`, and `robots.txt` (see `patterns/language.md`); the sitemap writes each home with its slash, `/pt/`, as Pages serves it |
| Lint and format | ESLint, with typescript-eslint, `eslint-plugin-astro`, `eslint-plugin-import-x` and `eslint-plugin-simple-import-sort`; Stylelint, with `stylelint-declaration-strict-value`; Prettier with `prettier-plugin-astro` |
| Tests | Vitest for the redirect's choice; Playwright and `@axe-core/playwright` against the built site (see `patterns/testing.md`) |

No Sentry, no analytics and no cookies: nothing runs in the browser, and the redirect keeps nothing.

## Code style

As `lume-console`'s, where it applies: Prettier's defaults with a 100-character line, one import block,
named exports only (except the config files and Astro's own files, which export what Astro reads),
`type` never `interface`, no `enum`, no `any`, comments only for what the code doesn't say.

## Rules lint enforces

- Pages, under `src/pages/`, are made only of `src/layouts/` and `src/components/`: no HTML element and
  no `class` in a page (`no-restricted-syntax` through `eslint-plugin-astro`'s parser).
- Every style comes from a token, in `src/styles/` and in a component's own `<style>` (Stylelint,
  through `postcss-html` in `.astro` files): no length or other unit (`unit-allowed-list`), no hex or
  named colour, no colour, maths or gradient function such as `rgb()` or `calc()`
  (`function-disallowed-list`), and every font property a `var(--...)`
  (`declaration-strict-value`); no `env()`, system colour or keyword border width. No style
  declares a custom property (`property-disallowed-list`), and every `var(--...)` names one in
  `@cantilevr/lume-tokens`' `tokens.css`, with no fallback
  (`stylelint-value-no-unknown-custom-properties`).
- A width in a media query is the tokens' breakpoint, `@media (--breakpoint-md)`: a literal width
  such as `(min-width: 40em)` fails, since its unit does (`unit-allowed-list`); a name not in
  `tokens.css` fails (`no-unknown-custom-media`, reading it through `referenceFiles`); and no style
  declares a `@custom-media` (`at-rule-disallowed-list`).
- No `<script>` in any `.astro` file, no `client:` directive, no `set:html` and no `is:raw`
  (`no-restricted-syntax`), so nothing ever ships to the browser; and no `define:vars`, since custom
  properties come from the tokens.
- An import reaches another folder through an alias, `@/` for `src/` and `@functions/` for `functions/`,
  and a file in the same folder through `./`. Lint fails only `..` (`no-restricted-imports`); the rest is
  checked in review. Both aliases are in `tsconfig.json`'s `paths`, which Vitest reads through
  `resolve.tsconfigPaths`.
- No code uses an API its library marks deprecated (`@typescript-eslint/no-deprecated`).

## Renovate

As `lume-console`'s: `@cantilevr` packages read from GitHub Packages with `PACKAGES_READ_TOKEN`, each new
version in a pull request of its own, the rest in the weekly group.

## CI

Every pull request runs the format check, lint, the type check (`astro check`), the tests and the
build, in `check.yml`'s `check` job, and the end-to-end tests in its `e2e` job, against the built site
served by `wrangler pages dev`, so the redirect and `_headers` run as Cloudflare runs them.
`commitlint.yml` checks its commits and its title, again when the title is edited, since the title
becomes the squashed commit. A pull request that changes `renovate.json` also runs
`renovate-config-validator`.

`.githooks/pre-commit` runs the `check` job's format check, lint, type check and tests before every
commit, on the whole repo as the commit would hold it: the staged content, copied to a temporary
folder. It refuses the commit when one fails or when the installed dependencies are out of date, and
never changes or stages a file. The build and the end-to-end tests stay in CI, and so does refusing a
`package.json` committed without its `pnpm-lock.yaml`, which CI's install does.

## Versions

As `lume-console`'s (doc-6, Versions): a patch on every merge into the integration branch, 0.1.0
first; `version.yml` comments it on the pull request, `release.yml` tags the merge commit `v<version>`
with a GitHub release. `release.yml` run by hand, given an integration branch, releases its head after
a rebase onto `main`, with the same rules as Console's. A pull request merged straight into
`main` is released too, so every version Cloudflare Pages deploys has a release.

## Deploys

Cloudflare Pages builds and serves the site, from the project `lume-site` in `lume-infra`'s Terraform.
The build gets `pnpm_config__auth`, the `read:packages` token, for `@cantilevr/lume-tokens`, as
Console's does.

| Environment | Address | Built from |
|---|---|---|
| Production | `lumeserve.com`; `www.lumeserve.com` redirects to it, 301, by a Cloudflare redirect rule | `main`, so a version reaches it when `main` is fast-forwarded (doc-6, Until staging exists) or a pull request merges into it |
| A pull request | Cloudflare's own preview address | Its branch |

`deployment.yml` runs on every push to `main` and shows it in GitHub as a deployment of the commit's
release, in the environment `production`, linking to that release: in progress once the commit has its
release, then succeeded or failed as Cloudflare Pages' build does, read from the "Cloudflare Pages"
check it posts on the commit. The same commit carries its previews' checks too, so
`scripts/record-deployment.sh` leaves out a success that names its branch and a failure that started
before the push; a failed preview names none, so one that starts after the push and fails before
production's build ends is taken for it. A commit with no release after five minutes fails the
workflow and gets no deployment; a build that hasn't finished after thirty marks it as an error. Once
a build retried in Cloudflare has finished, run the workflow again to correct the state, unless a
newer version has been deployed since: the run would show the older one as the latest.

The site knows its own address, `https://lumeserve.com`, as Astro's `site`, for canonical addresses
and the sitemap.

## Browsers

What Astro's default build supports. The end-to-end tests run in Chromium and WebKit.

## Security headers

`public/_headers`, Cloudflare Pages' own file, sends to every address:

| Header | Value |
|---|---|
| `Content-Security-Policy` | `default-src 'none'`; `style-src 'self'`; `img-src 'self'`; `font-src 'self'`; `frame-ancestors 'none'`; `base-uri 'none'`; `form-action 'none'`. Astro writes every style to a file (`build.inlineStylesheets: 'never'`), so no inline style is needed |
| `Referrer-Policy` | `strict-origin-when-cross-origin` |
| `X-Content-Type-Options` | `nosniff` |
| `Permissions-Policy` | Camera, microphone, location and payment off |

Cloudflare sends HSTS for the domain.

Pages applies `_headers` only to the files it serves, not to a Function's answer, so the root's
redirect carries none of these: a 302 with no body has nothing for them to protect, and repeating
them in `functions/index.ts` would be a second place to keep in step.

## Locally

`pnpm dev` runs Astro's dev server; `/` there shows the redirect's choice only through
`pnpm preview`, which runs `wrangler pages dev` over the build. `pnpm test` runs Vitest; `pnpm e2e`
runs Playwright against `pnpm preview`, after `pnpm build`. `PACKAGES_READ_TOKEN` goes in
`.env.local`, which git ignores; `.env.local.example` lists it, empty.
