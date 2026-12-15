# Layout

How the code is laid out, and what a page is made of.

```
src/
  pages/
    pt/                       the Portuguese pages
      index.astro             the home
      [text].astro            a legal text, one page per entry of the `legal` collection in Portuguese
    en/                       the English pages, the same files
    404.astro                 the not-found page, in both languages
  layouts/
    Page.astro                every page: <html lang>, the head (title, description, canonical, alternates), the header, the footer; with no language, the not-found page's (see pages/not-found.md)
    LegalText.astro           a legal text: its title, its "last updated" date, its body
  components/                 the parts pages are made of, the only place with HTML elements and classes: SiteHeader, SiteFooter, LanguageLinks, HomeIntro, TextList, NotFoundMessage, TextHeading, TextBody...
  content.config.ts           the `legal` collection and its schema (see texts.md)
  content/
    legal/                    the texts, one Markdown file per text and language (see texts.md)
    legal.ts                  each language's text pages, refusing a text missing in one language or with a different `updated` in each
    tables.ts                 the rehype plugin that lets a text's table scroll within itself
    provider.ts               the remark plugin that writes the provider's fields into a text (see texts.md)
  provider.ts                 who lume is, read by every text (see texts.md)
  i18n/                       the site's own words, pt.ts and en.ts, checked against each other by the type check; index.ts, the languages, dates, a page's address and the four texts in the order the home and the footer list them
  styles/                     the global styles, every value a token
functions/
  index.ts                    the root's redirect, and its choice of language (see language.md)
public/
  _headers                    the security headers (see conventions.md)
  robots.txt
test/                         the Vitest tests (see testing.md)
e2e/                          the Playwright tests (see testing.md)
scripts/
  version.sh                  the version a merge releases (see conventions.md)
  rebuild-target.sh           the head a rebuild releases, refused if it isn't an integration branch's or is already released
```

- A page is made only of `layouts/` and `components/`; `components/` holds every HTML element and
  class, styled in its own scoped `<style>`, and takes every value from `lume-tokens`. A text's own
  HTML, from its Markdown, is styled by `TextBody`, through `:global()` within its scope.
- Pages are built as `build.format: 'preserve'`: a text is `pt/services.html`, which Pages serves at
  `/pt/services`, and a home is `pt/index.html`, at `/pt/`.
- The pages are written to work without JavaScript, since none ships: links, and nothing else.
- Designed for phones first, since the privacy policy is opened from a catalogue on a phone;
  desktops get the same pages, in the same column.

## The column

`Page`'s `<main>`, styled in `Page.astro`'s own `<style>`: at most `--container-3xl` wide (768px),
centred, its parts one under another.

| | Padding, top and bottom | Padding, left and right | Between its parts |
|---|---|---|---|
| A phone | `--spacing-6` | `--spacing-4` | `--spacing-5` |
| From `--breakpoint-md` (768px) | `--spacing-10` | `--spacing-8` | `--spacing-6` |

## Every page

Except the not-found page, whose header and footer differ (see `pages/not-found.md`).

| Part | Holds |
|---|---|
| The header, `SiteHeader` | "lume", linking to the home in the page's language, and the language links, `LanguageLinks`: "PT · EN", the page's language as text and the other as a link to the same page in it, `hreflang` set |
| The footer, `SiteFooter` | The four texts, linked in the page's language, in the order terms, privacy policy, data processing agreement, list of services; the contact address, as a `mailto:` link, after `contact`. Muted, small text; the links one under another on a phone and in a row from `--breakpoint-md`. On a short page it follows the content, since the column can't be stretched to the window's height without a unit |

## Text on every page

| Key | English | Portuguese |
|---|---|---|
| `home`, the header's link's name | lume, home | lume, início |
| `language`, the language links' name | Language | Idioma |
| `privacy` | Privacy policy | Política de privacidade |
| `terms` | Terms of service | Termos de serviço |
| `dataProcessingAgreement` | Data processing agreement | Acordo de tratamento de dados |
| `services` | List of services | Lista de serviços |
| `contact` | Contact: {email} | Contacto: {email} |
| `legal`, the footer's list's name | Legal | Informação legal |
| `lastUpdated` | Last updated {date} | Última atualização: {date} |
| `translation`, at the top of an English text | This is a translation; where it differs from the Portuguese text, the Portuguese text prevails. | None |
