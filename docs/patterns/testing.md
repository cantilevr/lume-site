# Testing

| Kind | Owns |
|---|---|
| The redirect's choice, Vitest | `functions/index.ts`'s language for each `Accept-Language`: none, `pt-BR`, `en-US;q=0.8,pt;q=0.9`, `fr`, malformed |
| End to end, Playwright, against `wrangler pages dev` over the build | `/` redirects as `Accept-Language` asks; every page opens in both languages; every link on every page reaches a page that answers 200, or the contact's `mailto:`; the language links reach the same page; an unknown address answers 404; every answer carries the security headers, and every page loads with no CSP violation; the column's padding is the phone's at 767px wide and the wider one at 768px, so the breakpoint compiles |
| Accessibility | No `axe` violations, one check per page in each language |

The texts themselves are reviewed by the user, and by a lawyer before launch (doc-20); no test reads
their words.
