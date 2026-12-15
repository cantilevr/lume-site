# lume-site docs

What concerns only lume-site. What concerns more than one repo is in `lume-backlog`; what lume's legal
texts must hold is in its Legal and compliance document (doc-20).

| Doc | Holds |
|---|---|
| [Conventions](conventions.md) | The tools, the rules lint enforces, CI, versions, deploys and the security headers |
| Patterns, under `patterns/` | How every page behaves |
| Pages, under `pages/`, one file each | Its addresses, what it shows, its states, its text in Portuguese and English, and, until its milestone lands, a link to its design in `lume-designs` |

## Patterns

| Pattern | Covers |
|---|---|
| [Layout](patterns/layout.md) | How the code is laid out, what a page is made of, the header and footer |
| [Language](patterns/language.md) | The addresses, the root's redirect, the switch, search engines |
| [Legal texts](patterns/texts.md) | Where each text is kept, who lume is in them, dates and changes |
| [Testing](patterns/testing.md) | What each kind of test owns |

## Pages

| Page | Addresses |
|---|---|
| [Home](pages/home.md) | `/pt/`, `/en/`; `/` redirects to one |
| [Privacy policy](pages/privacy.md) | `/pt/privacy`, `/en/privacy` |
| [Terms of service](pages/terms.md) | `/pt/terms`, `/en/terms` |
| [Data processing agreement](pages/data-processing-agreement.md) | `/pt/data-processing-agreement`, `/en/data-processing-agreement` |
| [List of services](pages/services.md) | `/pt/services`, `/en/services` |
| [Not found](pages/not-found.md) | Any other address |

The designs of pages not built yet are in one place, built from `lume-designs`:
https://claude.ai/artifact/ACp8zsHfLyQ9AFe7f12HUs. A page doc links to each of its states, as
`#<state>`. Once the milestone that builds a page lands, its designs and the links to them are
deleted, and the page itself is the reference.
