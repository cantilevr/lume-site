# Legal texts

The terms of service, the privacy policy, the data processing agreement and the list of services, in
Portuguese and English. What each must hold is in `lume-backlog`'s Legal and compliance document
(doc-20), and in each text's page doc.

- **One Markdown file per text and language,** in the content collection `legal`:
  `src/content/legal/pt/privacy.md`, `src/content/legal/en/privacy.md`. Its front matter, checked by
  the collection's schema:

  | Field | Holds |
  |---|---|
  | `title` | The page's title |
  | `description` | The page's description, for search engines |
  | `updated` | The date it last changed in substance, an ISO date, shown as `Intl.DateTimeFormat` writes it |

  The two languages of a text carry the same `updated`: a text changes in both or in neither. The
  build refuses a text missing in one language, or whose two languages carry a different `updated`
  (`src/content/legal.ts`, which gives each language's pages their paths).
- **The Portuguese text prevails:** each English text says, at its top, that it's a translation and
  that the Portuguese text prevails where they differ. `LegalText` writes it, from the site's words
  (`translation`), so no text repeats it.
- **Tables** are Markdown tables. A rehype plugin, `src/content/tables.ts`, puts each in a box that
  scrolls sideways within itself and can take the keyboard's focus to scroll; Astro's `unified()`
  Markdown processor runs it, and the provider's remark plugin.
- **Who lume is, in one place:** `src/provider.ts` holds the provider's name and contact address:
  every text reads them, and the footer and the home read the contact address. Its tax number (NIF)
  and postal address join them once lume's company exists; a natural person's aren't published. A text writes them as `{provider.name}` and the
  like, in its words or its links' addresses (`mailto:{provider.contact}`); a remark plugin,
  `src/content/provider.ts`, fills them in and fails the build on a field the provider doesn't have.
  Changing the provider, when lume's company is set up, is one file and a new `updated` in every text:
  Astro caches a rendered text until its file changes, and the plugin's values don't count. Its values
  are the user's, given in the task that writes them; they're never guessed. Until the company exists,
  the provider is the user as a natural person (doc-20, The company).
- **Links between texts** are written as the slug, `[list of services](services)`, and resolve within
  the text's own language.
- **The record of past versions is git:** each change is a commit, with the text's new `updated`; no
  archive page. A change in substance is emailed to customers 30 days before it applies (the terms say
  so), outside this repo.
- **Plain language:** short sentences, the reader as "you" ("o cliente" where a contract needs the
  party), lume as "we" ("nós"); a table for anything with structure, as the list of services and the
  data the privacy policy names.
