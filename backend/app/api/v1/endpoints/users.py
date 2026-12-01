"""User endpoints."""

from typing import Optional
from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, Query, status

from app.core.dependencies import get_current_user, get_optional_user
from app.core.database import get_db
from app.models.user import User
from app.schemas.user import UserOut
from app.services.user_service import get_user_by_id
from sqlalchemy.orm import Session

router = APIRouter()


@router.get("/me", response_model=UserOut)
def me(current_user: User = Depends(get_current_user)):
    return current_user


@router.get("/{user_id}", response_model=UserOut)
def get_public_user(user_id: UUID, db: Session = Depends(get_db), _: User = Depends(get_optional_user)):
    user = get_user_by_id(db, user_id)
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    return user
