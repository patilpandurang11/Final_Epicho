"""Restaurant discovery endpoints."""

from typing import List, Optional
from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, Query

from app.core.dependencies import get_current_user, get_optional_user
from app.core.database import get_db
from app.models.business import BusinessProfile
from app.models.user import User
from app.schemas.restaurant import (
    MenuCreate,
    MenuItemCreate,
    MenuItemOut,
    MenuOut,
    RestaurantOfferOut,
    RestaurantReviewCreate,
    RestaurantReviewOut,
)
from app.services.restaurant_service import create_menu, create_menu_item, create_review, list_restaurants
from sqlalchemy.orm import Session

router = APIRouter()


@router.get("/", response_model=List)
def list_restaurants_endpoint(
    skip: int = Query(0, ge=0),
    limit: int = Query(20, ge=1, le=100),
    db: Session = Depends(get_db),
    _: Optional[User] = Depends(get_optional_user),
):
    restaurants = list_restaurants(db, skip=skip, limit=limit)
    return [
        {
            "id": str(r.id),
            "owner_id": str(r.owner_id),
            "subtype": r.subtype,
            "legal_name": r.legal_name,
            "trading_name": r.trading_name,
            "description": r.description,
            "city": r.city,
            "region": r.region,
            "is_verified": r.is_verified,
            "verification_status": r.verification_status,
            "followers_count": r.followers_count,
            "created_at": r.created_at.isoformat(),
        }
        for r in restaurants
    ]


@router.post("/menus", response_model=MenuOut, status_code=201)
def create_menu_endpoint(
    data: MenuCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    from app.services.business_service import get_business_by_owner
    business = get_business_by_owner(db, current_user.id)
    if not business or business.subtype != "restaurant":
        raise HTTPException(status_code=403, detail="Restaurant business profile required")
    return create_menu(db, business.id, data)


@router.post("/menus/{menu_id}/items", response_model=MenuItemOut, status_code=201)
def add_menu_item(
    menu_id: UUID,
    data: MenuItemCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return create_menu_item(db, menu_id, data)


@router.post("/{restaurant_id}/reviews", response_model=RestaurantReviewOut, status_code=201)
def add_restaurant_review(
    restaurant_id: UUID,
    data: RestaurantReviewCreate,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    return create_review(db, restaurant_id, current_user.id, data)
