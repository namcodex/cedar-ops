from datetime import date, datetime
from decimal import Decimal

from pydantic import BaseModel, ConfigDict, Field


class PropertyCreate(BaseModel):
    name: str = Field(min_length=2, max_length=120)
    location: str = Field(min_length=2, max_length=120)
    building: str = Field(min_length=1, max_length=120)
    flat_number: str = Field(min_length=1, max_length=30)


class PropertyRead(PropertyCreate):
    id: int
    created_at: datetime
    model_config = ConfigDict(from_attributes=True)


class TenantCreate(BaseModel):
    full_name: str = Field(min_length=2, max_length=160)
    phone: str = Field(min_length=5, max_length=40)
    property_id: int
    room_label: str = Field(min_length=1, max_length=40)
    monthly_rent: Decimal = Field(gt=0, max_digits=10, decimal_places=2)
    move_in_date: date


class TenantRead(TenantCreate):
    id: int
    status: str
    model_config = ConfigDict(from_attributes=True)
