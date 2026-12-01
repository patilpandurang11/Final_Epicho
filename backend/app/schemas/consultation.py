"""Consultation schemas."""

from datetime import datetime
from typing import Optional
from uuid import UUID

from pydantic import BaseModel


class AvailabilitySlotBase(BaseModel):
    starts_at: datetime
    ends_at: datetime
    slot_type: str = "consultation"


class AvailabilitySlotCreate(AvailabilitySlotBase):
    pass


class AvailabilitySlotOut(BaseModel):
    id: str
    professional_id: str
    starts_at: str
    ends_at: str
    is_booked: bool

    class Config:
        from_attributes = True


class AppointmentBase(BaseModel):
    slot_id: UUID
    notes: Optional[str] = None


class AppointmentCreate(AppointmentBase):
    pass


class AppointmentOut(BaseModel):
    id: str
    professional_id: str
    client_id: str
    starts_at: str
    ends_at: str
    status: str
    fee: Optional[float]
    notes: Optional[str]

    class Config:
        from_attributes = True


class ConsultationRequestBase(BaseModel):
    professional_id: UUID
    subject: str
    message: str


class ConsultationRequestCreate(ConsultationRequestBase):
    pass


class ConsultationRequestOut(BaseModel):
    id: str
    professional_id: str
    client_id: str
    subject: str
    message: str
    status: str
    created_at: str

    class Config:
        from_attributes = True


class ConsentRecordCreate(BaseModel):
    professional_id: UUID
    purpose: str


class ConsentRecordOut(BaseModel):
    id: str
    client_id: str
    professional_id: str
    purpose: str
    granted: bool
    version: str

    class Config:
        from_attributes = True
