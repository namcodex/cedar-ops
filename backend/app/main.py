from contextlib import asynccontextmanager

from fastapi import Depends, FastAPI, HTTPException, status
from sqlalchemy import select
from sqlalchemy.orm import Session

from app.config import settings
from app.database import Base, engine, get_db
from app.models import Property, Tenant
from app.schemas import PropertyCreate, PropertyRead, TenantCreate, TenantRead


@asynccontextmanager
async def lifespan(_: FastAPI):
    # Development convenience only. Use Alembic migrations in deployed environments.
    Base.metadata.create_all(bind=engine)
    yield


app = FastAPI(title=settings.app_name, version="0.1.0", lifespan=lifespan)


@app.get("/health", tags=["system"])
def health():
    return {"status": "ok", "service": "cedar-ops-api"}


@app.post(f"{settings.api_prefix}/properties", response_model=PropertyRead,
          status_code=status.HTTP_201_CREATED, tags=["properties"])
def create_property(payload: PropertyCreate, db: Session = Depends(get_db)):
    record = Property(**payload.model_dump())
    db.add(record)
    db.commit()
    db.refresh(record)
    return record


@app.get(f"{settings.api_prefix}/properties", response_model=list[PropertyRead], tags=["properties"])
def list_properties(db: Session = Depends(get_db)):
    return db.scalars(select(Property).order_by(Property.id.desc())).all()


@app.post(f"{settings.api_prefix}/tenants", response_model=TenantRead,
          status_code=status.HTTP_201_CREATED, tags=["tenants"])
def create_tenant(payload: TenantCreate, db: Session = Depends(get_db)):
    if db.get(Property, payload.property_id) is None:
        raise HTTPException(status_code=404, detail="Property not found")
    record = Tenant(**payload.model_dump())
    db.add(record)
    db.commit()
    db.refresh(record)
    return record


@app.get(f"{settings.api_prefix}/tenants", response_model=list[TenantRead], tags=["tenants"])
def list_tenants(db: Session = Depends(get_db)):
    return db.scalars(select(Tenant).order_by(Tenant.id.desc())).all()
