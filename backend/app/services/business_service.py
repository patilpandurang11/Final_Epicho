"""Business profile service."""

from typing import Optional
from uuid import UUID

from fastapi import HTTPException, status
from sqlalchemy.orm import Session

from app.models.business import BusinessProfile
from app.models.user import User
from app.schemas.business import BusinessProfileCreate, BusinessProfileUpdate


def get_business_profile(db: Session, business_id: UUID) -> Optional[BusinessProfile]:
    return db.query(BusinessProfile).filter(BusinessProfile.id == business_id, BusinessProfile.is_deleted == False).first()  # noqa: E712


def get_business_by_owner(db: Session, owner_id: UUID) -> Optional[BusinessProfile]:
    return db.query(BusinessProfile).filter(BusinessProfile.owner_id == owner_id, BusinessProfile.is_deleted == False).first()  # noqa: E712


def create_business_profile(db: Session, owner: User, data: BusinessProfileCreate) -> BusinessProfile:
    existing = get_business_by_owner(db, owner.id)
    if existing:
        raise HTTPException(status_code=400, detail="Business profile already exists")
    profile = BusinessProfile(
        owner_id=owner.id,
        subtype=data.subtype,
        legal_name=data.legal_name,
        trading_name=data.trading_name,
        description=data.description,
        website_url=data.website_url,
        contact_email=data.contact_email,
        contact_phone=data.contact_phone,
        address=data.address,
        city=data.city,
        region=data.region,
        country=data.country,
        postal_code=data.postal_code,
    )
    db.add(profile)
    db.commit()
    db.refresh(profile)
    return profile


def update_business_profile(db: Session, profile: BusinessProfile, data: BusinessProfileUpdate) -> BusinessProfile:
    for field, value in data.model_dump(exclude_unset=True).items():
        setattr(profile, field, value)
    db.commit()
    db.refresh(profile)
    return profile
