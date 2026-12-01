"""Business profile endpoints."""

from typing import Optional
from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException

from app.core.dependencies import get_current_user, get_optional_user
from app.core.database import get_db
from app.models.business import BusinessProfile
from app.models.user import User
from app.schemas.business import (
    BusinessProfileCreate,
    BusinessProfileOut,
    BusinessProfileUpdate,
    RestaurantProfileOut,
    VerificationRequestCreate,
    VerificationRequestOut,
)
from app.services.business_service import (
    create_business_profile,
    get_business_by_owner,
    get_business_profile,
    update_business_profile,
)
from sqlalchemy.orm import Session

router = APIRouter()


@router.get("/profile", response_model=Optional[BusinessProfileOut])
def my_profile(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    profile = get_business_by_owner(db, current_user.id)
    return profile


@router.post("/profile", response_model=BusinessProfileOut, status_code=201)
def create_profile(
    data: BusinessProfileCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return create_business_profile(db, current_user, data)


@router.patch("/profile", response_model=BusinessProfileOut)
def update_profile(
    data: BusinessProfileUpdate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    profile = get_business_by_owner(db, current_user.id)
    if not profile:
        raise HTTPException(status_code=404, detail="Business profile not found")
    return update_business_profile(db, profile, data)


@router.get("/{business_id}", response_model=BusinessProfileOut)
def get_public_business(
    business_id: UUID,
    db: Session = Depends(get_db),
    _: Optional[User] = Depends(get_optional_user),
):
    profile = get_business_profile(db, business_id)
    if not profile:
        raise HTTPException(status_code=404, detail="Business not found")
    return profile


@router.post("/verification-request", response_model=VerificationRequestOut)
def request_verification(
    data: VerificationRequestCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    # Mock: store verification request
    from app.models.user import VerificationRequest
    req = VerificationRequest(user_id=current_user.id, type=data.type, status="pending")
    db.add(req)
    db.commit()
    db.refresh(req)
    return req
