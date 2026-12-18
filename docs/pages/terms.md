# Terms of service

`/pt/terms` and `/en/terms`: the contract between lume and each customer. A customer accepts them by
using lume; Console's sign-in says so, and links them (see `lume-console`'s sign-in page).

Made of `LegalText`, from `src/content/legal/{pt,en}/terms.md` (see `patterns/texts.md`).

## What it holds

An introduction: the terms are the contract with each customer, the business or sole trader that
uses lume, and using lume accepts them, as Console's sign-in says. The party is "the customer" ("o
cliente"), as in the data processing agreement, which is part of them. Then, each a `##` section:

| Section, English | Section, Portuguese | Holds |
|---|---|---|
| Who we are | Quem somos | The provider's name (`src/provider.ts`) and the contact address |
| Who may use lume | Quem pode usar o lume | Businesses and sole traders only, for their business, not consumers |
| What we provide | O que fornecemos | Console, and the products turned on for the account, each named by what it does, with no link (Cellar: a wine seller's catalogue, shared online with buyers); the address through which the customer's own AI agents work in lume, `api.lumeserve.com/mcp`, written as plain text with no link; free while lume is tested |
| The customer's obligations | As obrigações do cliente | Lawful content they may publish; alcohol never sold or made available to minors (Decree-Law 50/2013, as amended); the Advertising Code's rules on alcohol (article 17), for what a customer publishes; letting only their own people sign in |
| The customer's agents | Os agentes do cliente | An owner may connect their own AI agent to an account, from Console. It acts as the person who connected it, with what their role allows there, until disconnected in Console's settings. The customer is responsible for what their agent reads and does in lume, and for the AI provider it sends that to, which is the customer's choice and not one of lume's services |
| Personal data | Dados pessoais | The data processing agreement, part of these terms, linked, for what the customer holds about others; the privacy policy, linked, for what lume holds about the customer |
| Liability | Responsabilidade | Capped at what the customer paid in the 12 months before the damage, nothing while free, except where the law forbids a cap |
| Ending the contract | Fim do contrato | The customer may stop at any time, closing the account by writing to the contact address; lume may end the contract if the customer breaks the terms, telling them by email. Either way the account is closed, its data returned if asked for at the contact address within 30 days of closing, then deleted 30 days after closing and gone from backups within 7 days more, keeping only what the law makes lume keep, as the data processing agreement says |
| Changes | Alterações | Emailed to customers 30 days before they apply, and published here with the date |
| The law that applies | Lei aplicável | Portuguese law; the courts of the provider's domicile |

Closing an account and exporting its data aren't built, so both are on request to the contact address.

## Text

| Part | English | Portuguese |
|---|---|---|
| Title | Terms of service | Termos de serviço |
| Description | The contract between lume and each business or sole trader that uses it. | O contrato entre o lume e cada empresa ou empresário em nome individual que o usa. |

The body is in `src/content/legal/{pt,en}/terms.md`.

## States

As the privacy policy's: [A legal text](https://claude.ai/artifact/ACp8zsHfLyQ9AFe7f12HUs#site-text), [In English](https://claude.ai/artifact/ACp8zsHfLyQ9AFe7f12HUs#site-text-en), [On a
phone](https://claude.ai/artifact/ACp8zsHfLyQ9AFe7f12HUs#site-text-phone).
