# Privacy policy

`/pt/privacy` and `/en/privacy`: what lume does with personal data, as controller, for its customers
and for the people who browse its customers' public pages. What lume holds for its customers' own
customers and staff, as processor, is the data processing agreement's.

Made of `LegalText`, from `src/content/legal/{pt,en}/privacy.md` (see `patterns/texts.md`).

## What it holds

An introduction: lume is the controller for its customers' data and for the people who browse their
public pages; what a customer keeps about its own customers and staff is the data processing
agreement's, linked. Then, each a `##` section:

| Section | Holds, from doc-20 |
|---|---|
| Who we are | The provider's name (`src/provider.ts`) and the contact address, for anything about personal data |
| What we hold, and why | A table, Data, Whose, What for, Legal basis: customers' name, email and sessions, with each one's browser, for signing in and the invitation that opens their account (no Google account until Console signs in with Google); their business details, shown publicly, personal data for a sole trader; the IP address and browser of whoever opens a public page, only in Cloudflare's own retention, never in lume's logs or error reports; the email and message of whoever writes to the contact address; the agents a customer connects, with when each was connected and last used; the IP address of whoever calls lume's API without signing in, counted only in memory to limit how many calls one address makes, never stored or logged. Customers' rows, their agents included, rest on performing the contract; the IP addresses and mail to the contact on legitimate interest. Then: without a name and email there's no account, and nothing else is required; no automated decisions or profiles |
| How long | A table of doc-20's retention, while it's lume's choice: the account and business details, 30 days after it closes; sessions, 30 days after they end; sign-in links, a day; a connected agent, 30 days after it's disconnected or goes 30 days unused, and its requests to connect and expired tokens, a day; an IP address counted against the limits, two minutes after its last call, two hours after its last client registration; mail to the contact, as long as it's needed to answer; backups, 7 days. Then: the IP address and browser, as long as Cloudflare keeps them |
| Who receives it | The list of services, linked, which says what each receives and where; lume sells no personal data |
| What's kept on your device | A table, Name, Where, How long, What for, each needing no consent, as each is needed for what you asked; none tracks or measures. `lume_session`, Console's session cookie, sent to every `lumeserve.com` address, until the session ends or 30 days unused; `sidebar_state`, Console's sidebar cookie, 7 days; `lume.lastAccount`, in Console's browser storage, until you sign out or clear it; `lume.language`, likewise, until cleared; `lume_lang`, a cookie for every catalogue on `cellar.lumeserve.com`, 6 months, set only when you pick a language; `lume_cart`, a cookie for one seller's catalogue on `cellar.lumeserve.com`, 30 days from its last change, the cart you're filling in; the place in the catalogue, in the tab's storage, while it's open |
| Your rights | A table, Right, What you can ask: access, correction, erasure, restriction, portability, objection. How to ask (the contact address); the answer within a month; the right to complain to the CNPD |
| Changes | Shown here, with the date it was last updated |

The names in the device table are the code's: lume-api's `SessionCookie`, lume-console's sidebar and
its storage keys, and lume-cellar's `lume_lang` and `lume_cart`. A change to one changes this text,
with a new `updated`.

## Text

| Part | English | Portuguese |
|---|---|---|
| Title | Privacy policy | Política de privacidade |
| Description | What lume does with the personal data of its customers and of the people who browse its customers' public pages. | O que o lume faz com os dados pessoais dos seus clientes e de quem visita as páginas públicas dos clientes. |

The body is in `src/content/legal/{pt,en}/privacy.md`.

## States

| State | Shows |
|---|---|
| [A legal text](https://claude.ai/artifact/ACp8zsHfLyQ9AFe7f12HUs#site-text) | The title, "Last updated", the body, in Portuguese |
| [In English](https://claude.ai/artifact/ACp8zsHfLyQ9AFe7f12HUs#site-text-en) | The note that the Portuguese text prevails, then the same |
| [On a phone](https://claude.ai/artifact/ACp8zsHfLyQ9AFe7f12HUs#site-text-phone) | One column; a table scrolls sideways within itself |
