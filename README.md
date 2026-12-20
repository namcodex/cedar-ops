# Cedar Ops

**A practical property operations workspace.**

Cedar Ops is an early-stage project preview for managing locations, buildings, floors, flats, rooms, residents, rent collections, maintenance and operating costs.

> **Public preview:** This repository and its demo website are public. All people, properties, amounts and activity shown are fictional sample data. The preview does not store records or connect to a live business database.

## Interactive preview

The static preview includes working front-end demonstration actions:

- Navigate between dashboard, properties, tenants, payments, maintenance, reports and settings.
- Search sample records.
- View property and room photography.
- Add fictional properties and tenants.
- Record sample rent payments and expenses.
- Add maintenance requests.
- See dashboard totals and charts update during the browser session.
- Download CSV reports.
- Print a report or save it as PDF using the browser print dialog.

Changes exist only in browser memory and reset when the page is reloaded. No actual payment, WhatsApp message, tenant record or document is created.

## Backend engineering workspace

Open the [Cedar Ops Backend Engineering Workspace](https://namcodex.github.io/cedar-ops/backend-workspace.html) to inspect the FastAPI source scaffold in a dark code-editor-style interface. The hosted workspace is a static source viewer with a command reference; it does not execute code or provide a remote shell. Run the actual backend locally using the instructions in [`backend/README.md`](backend/README.md).

The starter API includes health, property and tenant endpoints with SQLAlchemy persistence. It is an early development scaffold, not a production-ready service.

## Property model

The planned data model supports:

`Company → Location → Building → Floor → Flat → Room → Tenant`

One floor can contain several flats, and each flat has its own rooms and operational records.

## Planned application architecture

- Next.js + TypeScript.
- PostgreSQL.
- Prisma schema and migrations.
- Owner-only authentication with multi-factor authentication.
- Docker Compose for local and self-hosted deployment.
- n8n for scheduled reminders and approved integrations.
- Private document storage.
- Protected remote access through a secure reverse proxy or tunnel.

GitHub Pages hosts only the static public preview. It cannot host the future server-side application, private database or tenant documents.

## Local preview

Open `index.html` in a browser or serve the repository using a static web server.

## Image credits

The property preview uses illustrative photographs available under the Pexels free-to-use license. They are not photographs of any managed property.

- Building exterior: [Gabriele Niek on Pexels](https://www.pexels.com/photo/residential-building-facade-in-abu-dhabi-34235062/)
- Bedroom: [AJ Ahamad on Pexels](https://www.pexels.com/photo/modern-minimalist-bedroom-interior-in-dubai-32168988/)
- Kitchen: [AJ Ahamad on Pexels](https://www.pexels.com/photo/modern-kitchen-interior-in-dubai-apartment-29149072/)

## Security

Never commit real tenant data, Emirates IDs, passports, bank details, credentials, private documents, database backups or production environment files.

See [SECURITY.md](SECURITY.md).

## License

No open-source license has been granted. All rights are reserved by the repository owner unless a license is added.
