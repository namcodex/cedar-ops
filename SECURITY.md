# Security Policy

## Public repository warning

This repository is public. Treat every committed file, issue, pull request, workflow log and Git history entry as publicly visible.

## Do not commit

- Real tenant, owner or employee personal data.
- Emirates ID, passport or other identity documents.
- Phone numbers, email addresses or private addresses.
- Bank account details, card data or payment references.
- API keys, passwords, session tokens or private certificates.
- Production database exports, backups or private invoices.
- Internal business agreements or compliance documents.

Use fictional records only.

## Production deployment

The public preview is static and must not be used to collect, store or process tenant information.

The future application must use server-side authorization, secure sessions, MFA, database-level access controls, private file storage, encrypted backups, rate limiting and audit logs.

Keep PostgreSQL, n8n administration, storage endpoints and secret-bearing services off the public internet.

## Reporting a vulnerability

Do not publish sensitive exploit details or personal data in a public issue. Contact the repository owner privately through GitHub's available private contact channels.
