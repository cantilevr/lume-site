# Not found

Any address that isn't a page answers 404 with `404.astro`, which Pages serves for every unknown
address: "lume" and both languages at once, since the address names neither. It's `noindex`.

- `Page` with no language: `<html lang="pt-PT">`, as the redirect's and the texts' default, and each
  language's block carries its own `lang`.
- The header is "lume" alone, linking to `/`, which chooses the reader's language; no language links,
  since there's no same page in the other language, and no footer, which is in one language.
- No canonical address and no alternates; it isn't in the sitemap.
- It uses the ordinary column, its blocks at the top with the column's gap, not centred in the
  window as designed: the column can't be stretched to the window's height without a unit.

| State | Shows |
|---|---|
| [Not found](https://claude.ai/artifact/ACp8zsHfLyQ9AFe7f12HUs#site-not-found) | "Página não encontrada" and "Page not found", each with a link to its home |

| Key | English | Portuguese |
|---|---|---|
| `notFound` | Page not found | Página não encontrada |
| `goHome` | Go to lume's home | Ir para o início |
