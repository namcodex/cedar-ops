# Cedar Ops

**A private-first property operations platform.**

Cedar Ops is a working project for organizing locations, buildings, floors, flats, rooms, resident records, rent collection, maintenance and operating expenses in one place.

> **Project status:** Early development / public preview  
> **Important:** This repository is public. It contains no real customer, tenant, identity, payment or property records. All figures and property examples shown in the preview are fictional.

## Project goals

- Flexible property structure: location → building → floor → flat → room.
- Multiple flats on the same floor and multiple rooms in each flat.
- Tenant onboarding, room assignment and move-out notice tracking.
- Rent schedules, payment records and overdue balances.
- Maintenance, inventory, utility bills and expenses.
- Separate property reports and consolidated financial summaries.
- English and Arabic interface support, including RTL layout.
- Optional workflow automation through self-hosted n8n.
- Owner-only administration and private document handling.

## Current preview

The public GitHub Pages site is a static product preview. It uses fictional sample data and is not connected to a database, authentication service, WhatsApp or payment provider.

## Planned architecture

- Next.js + TypeScript for the application.
- PostgreSQL for persistent business records.
- Prisma for schema management and migrations.
- Secure authentication with two-factor authentication.
- Docker Compose for local and self-hosted deployment.
- n8n for scheduled notifications and integrations.
- Private file storage for documents.
- Caddy / a protected tunnel for controlled remote access.

The final application backend must run on an appropriate server. GitHub Pages is used only for this static public preview and cannot host the database or server-side application.

## Local preview

Open `index.html` directly in a browser, or serve the repository with any static web server.

## Security

Never commit real tenant records, Emirates IDs, passports, bank details, credentials, API keys, private documents, database dumps or production environment files.

For security reporting, see [SECURITY.md](SECURITY.md).

## License

No open-source license has been granted yet. All rights are reserved by the repository owner unless a license is added.
