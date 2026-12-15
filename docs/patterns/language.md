# Language

Every page exists in Portuguese and English, each at its own address, so a link always opens the
language it names, and search engines index both. The site can't choose for the reader the way
`lume-cellar` does, since it's static; only `/` chooses.

| Address | Language |
|---|---|
| `/pt/...` | Portuguese, `<html lang="pt-PT">` |
| `/en/...` | English, `<html lang="en-GB">` |
| `/` | None: it redirects, below |

- **The same slugs in both,** in English: `/pt/privacy` and `/en/privacy`, so switching language
  changes only the first part, and other repos link by the page's own language.
- **`/` redirects, 302,** to `/pt/` or `/en/`: the first of `Accept-Language`'s languages, by its `q`,
  that's Portuguese or English in any region; otherwise Portuguese. It's `functions/index.ts`, a
  Cloudflare Pages Function, which sends `Vary: Accept-Language` and `Cache-Control: private,
  no-store`, and keeps nothing. 302, not 301, since the choice is the reader's, not the address's.
- **`/pt` and `/en` without the slash** redirect to `/pt/` and `/en/`, as Pages does for a folder.
- **The language links** go to the same page in the other language; no cookie keeps the choice.
- **Other repos link by language:** `lume-cellar`'s footer and Console link to `/pt/...` or `/en/...`,
  the language of the page the link is on.
- **Dates** show as `Intl.DateTimeFormat` writes them: "15 de dezembro de 2026", "15 December 2026".

## Search engines

- `robots.txt` allows everything and names the sitemap, `/sitemap-index.xml`, from `@astrojs/sitemap`,
  which lists both languages of every page, each naming the other as its alternate.
- Each page's canonical address is its own, and it names both languages as `hreflang` alternates,
  `pt` and `en`; the `x-default` is `/` for the home, and the Portuguese address for a text.
- The not-found page is `noindex`.
