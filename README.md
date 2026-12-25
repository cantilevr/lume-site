# lume-site

lume's own site, at `lumeserve.com`: what lume is, how to reach it, and its legal texts (the terms of
service, the privacy policy, the data processing agreement and the list of services), in Portuguese
and English. This repo holds its code and its own docs, under `docs/`.

## Setup

- Node 26 and pnpm, as `package.json` names them.
- `@cantilevr/lume-tokens` comes from GitHub Packages: `.npmrc` names the registry, and a token with
  `read:packages` goes in your own `~/.npmrc` as `//npm.pkg.github.com/:_authToken=<token>`.
- `git config core.hooksPath .githooks` once, so format, lint, types and unit tests are checked before
  every commit and commitlint checks every commit message.
- `pnpm install`.

| Script | Does |
|---|---|
| `pnpm dev` | Serves the site locally |
| `pnpm build` | Builds the static site into `dist/` |
| `pnpm preview` | Serves `dist/` with `wrangler pages dev`, as Cloudflare Pages serves it |
| `pnpm test` | Vitest |
| `pnpm e2e` | Playwright against `pnpm preview`, after `pnpm build`; `pnpm exec playwright install chromium webkit` after `pnpm install` and after each Playwright upgrade |
| `pnpm lint`, `pnpm typecheck`, `pnpm format:check` | The checks: ESLint and Stylelint, `astro check`, Prettier; `pnpm format` formats |
