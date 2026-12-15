# Testing

| Kind | Owns |
|---|---|
| The redirect's choice, Vitest | `functions/index.ts`'s language for each `Accept-Language`: none, `pt-BR`, `en-US;q=0.8,pt;q=0.9`, `fr`, malformed |
| End to end, Playwright, against `wrangler pages dev` over the build | `/` redirects as `Accept-Language` asks; every page opens in both languages; every link on every page reaches a page that answers 200, or the contact's `mailto:`; the language links reach the same page; an unknown address answers 404; every answer carries the security headers, and every page loads with no CSP violation; the column's padding is the phone's at 767px wide and the wider one at 768px, so the breakpoint compiles; a text's table scrolls within itself and the page never does on a phone, and fills the column on a desktop; every text shows the date it last changed, and only an English text the note that the Portuguese text prevails; the head's canonical address and alternates, `robots.txt` and the sitemap; each text's own content, where its page doc has a table to check (the list of services; the privacy policy's sections, its contact, its links to the list of services and the data processing agreement, and what's kept on the device; the data processing agreement's sections and its link to the list of services; the terms' sections, their contact, and their links to the data processing agreement and the privacy policy) |
| Accessibility | No `axe` violations, through `@axe-core/playwright`, one check per page in each language, on a phone and on a desktop. The homes' check comes with the home page, since until then they are a placeholder with no heading |

The texts themselves are reviewed by the user, and by a lawyer before launch (doc-20); no test reads
their prose, only the rows of a table their page doc lists.
