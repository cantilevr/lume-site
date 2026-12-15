# Data processing agreement

`/pt/data-processing-agreement` and `/en/data-processing-agreement`: lume as processor of the personal
data its customers hold about others, their guests, buyers and staff (GDPR article 28). It's part of
the terms of service, so it's accepted with them.

Made of `LegalText`, from `src/content/legal/{pt,en}/data-processing-agreement.md` (see
`patterns/texts.md`). The privacy policy links it.

## What it holds

An introduction: what the agreement covers, that it's part of the terms of service, and GDPR
article 28. Then, each a `##` section:

| Section, English | Section, Portuguese | Holds |
|---|---|---|
| The parties | As partes | The customer as controller, lume (the provider's name) as processor; the contact address |
| What we process | O que tratamos | Only what the customer's products hold, only to provide them, on the customer's instructions, which are the products' own behaviour; lume says so if an instruction breaks the law |
| Confidentiality and security | Confidencialidade e segurança | Who at lume may reach the data, bound to confidentiality; a table, Measure, How, of how it's protected, from the System overview (doc-5): encryption in transit (TLS 1.2 at least); access by key, the server taking only two kinds of connection from outside, Cloudflare's and the one used to administer it; backups in the EU kept 7 days |
| Other services | Outros serviços | The list of services, linked; a new one emailed to customers 30 days before it's used, and the customer may end the contract if they object (GDPR article 28(2)) |
| Breaches | Violações de dados | Told to the customer within 48 hours of lume learning of one (GDPR article 33(2)), with what lume knows |
| Helping the customer | Ajudar o cliente | With their people's rights, a request made to lume passed on to them, and with their own duties under GDPR articles 32 to 36, each named |
| When the customer leaves | Quando o cliente sai | The data returned if asked for within 30 days of leaving, then deleted, gone from backups within 7 days more, keeping only what the law makes lume keep |
| Audits | Auditorias | The information the customer needs to show compliance, on request |

## Text

| Part | English | Portuguese |
|---|---|---|
| Title | Data processing agreement | Acordo de tratamento de dados |
| Description | How lume handles, as processor, the personal data its customers hold about their own customers and staff. | Como o lume trata, como subcontratante, os dados pessoais que os seus clientes guardam sobre os seus próprios clientes e equipa. |

The body is in `src/content/legal/{pt,en}/data-processing-agreement.md`.

## States

As the privacy policy's: [A legal text](https://claude.ai/artifact/ACp8zsHfLyQ9AFe7f12HUs#site-text), [In English](https://claude.ai/artifact/ACp8zsHfLyQ9AFe7f12HUs#site-text-en), [On a
phone](https://claude.ai/artifact/ACp8zsHfLyQ9AFe7f12HUs#site-text-phone).
