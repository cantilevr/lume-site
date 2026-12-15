# List of services

`/pt/services` and `/en/services`: every service that receives personal data from lume today: what
it receives and where. The privacy policy and the data processing agreement link to it. A milestone
that brings a new service adds it here (doc-20, Services that receive personal data).

Made of `LegalText`, from `src/content/legal/{pt,en}/services.md`: a short introduction and a
table, a row per service, with what it receives and where.

| Service | Receives | Where |
|---|---|---|
| Hetzner | Everything lume stores, on its server | Germany (Nuremberg) |
| Cloudflare | Traffic to every lume address, and DNS; in R2, public files (logos, photos, technical sheets) and the database's backups; mail to the contact address, which it forwards | Global; R2 in its EU jurisdiction |
| Resend | Email addresses, and the content of the emails we send | United States, under the EU Standard Contractual Clauses and the EU-US Data Privacy Framework |
| Grafana Cloud | Logs, metrics and alert history, with whatever personal data reaches a log line | EU |
| Sentry | Error reports, with whatever personal data reaches an error | EU |
| Google | The mailbox the contact address forwards to, and the mail in it | Global |

## Text

| Part | English | Portuguese |
|---|---|---|
| Title | List of services | Lista de serviços |
| Description | The services that receive personal data from lume today, what they receive, and where. | Os serviços que recebem dados pessoais do lume hoje, o que recebem, e onde. |
| Introduction | The services that receive personal data from lume today: what they receive, and where. | Os serviços que recebem dados pessoais do lume hoje: o que recebem, e onde. |
| The table's head | Service, Receives, Where | Serviço, Recebe, Onde |

The rows' Portuguese is in `src/content/legal/pt/services.md`.

## States

| State | Shows |
|---|---|
| [The list](https://claude.ai/artifact/ACp8zsHfLyQ9AFe7f12HUs#site-services) | The introduction and the table |
| [On a phone](https://claude.ai/artifact/ACp8zsHfLyQ9AFe7f12HUs#site-services-phone) | The table's cells wrap; when it is still wider than the column, it scrolls sideways within itself |
