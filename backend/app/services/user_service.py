"""User service."""

from typing import Optional
from uuid import UUID

from fastapi import HTTPException, status
from sqlalchemy.orm import Session

from app.models.user import User, UserProfile
from app.schemas.user import UserProfileUpdate


def get_user_by_id(db: Session, user_id: UUID) -> Optional[User]:
    return db.query(User).filter(User.id == user_id, User.is_deleted == False).first()  # noqa: E712


def get_user_by_email(db: Session, email: str) -> Optional[User]:
    return db.query(User).filter(User.email == email, User.is_deleted == False).first()  # noqa: E712


def update_profile(db: Session, user: User, data: UserProfileUpdate) -> User:
    for field, value in data.model_dump(exclude_unset=True).items():
        if hasattr(user, field):
            setattr(user, field, value)
    db.commit()
    db.refresh(user)
    return user


def upsert_profile_detail(db: Session, user: User, data: UserProfileUpdate) -> UserProfile:
    profile = db.query(UserProfile).filter(UserProfile.user_id == user.id).first()
    if not profile:
        profile = UserProfile(user_id=user.id)
        db.add(profile)
    for field in ["city", "preferred_language", "health_data_consent", "theme_preference"]:
        if hasattr(data, field) and getattr(data, field) is not None:
            setattr(profile, field, getattr(data, field))
    db.commit()
    db.refresh(profile)
    return profile
