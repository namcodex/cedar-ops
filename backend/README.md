# Cedar Ops API — development scaffold

This is a real FastAPI backend starter, separate from the GitHub Pages preview.

## Local run (SQLite development mode)

```bash
cd backend
python -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
cp .env.example .env
uvicorn app.main:app --reload
```

- Health: http://127.0.0.1:8000/health
- OpenAPI docs: http://127.0.0.1:8000/docs
- API prefix: `/api/v1`

## PostgreSQL with Docker

Set `DATABASE_URL=postgresql+psycopg://cedar_app:<password>@db:5432/cedar_ops` and a strong `POSTGRES_PASSWORD` in the private `.env` file, then run:

```bash
docker compose up --build
```

Never commit `.env`, real tenant records, identity documents, credentials or database backups.

## Current implementation

- Health endpoint.
- Property create/list endpoints.
- Tenant create/list endpoints.
- SQLAlchemy persistence.
- Request validation through Pydantic.
- Development schema creation on startup.

## Not production-ready yet

Authentication, authorization, audit events, Alembic migration revisions, pagination, rate limiting, structured logging, automated tests, private file storage, backup/restore and compliance checks must be implemented and reviewed before real data or public deployment. The demo must use fictional records only.
