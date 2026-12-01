"""Restaurant discovery service."""

from typing import Optional
from uuid import UUID

from fastapi import HTTPException, status
from sqlalchemy.orm import Session

from app.models.business import BusinessProfile
from app.models.restaurant_business import Menu, MenuItem, RestaurantOffer, RestaurantReview
from app.schemas.restaurant import MenuCreate, MenuItemCreate, RestaurantReviewCreate


def list_restaurants(db: Session, skip: int = 0, limit: int = 20):
    return (
        db.query(BusinessProfile)
        .filter(BusinessProfile.subtype == "restaurant", BusinessProfile.is_deleted == False)  # noqa: E712
        .order_by(BusinessProfile.created_at.desc())
        .offset(skip)
        .limit(limit)
        .all()
    )


def create_menu(db: Session, business_id: UUID, data: MenuCreate) -> Menu:
    menu = Menu(business_id=business_id, name=data.name, description=data.description)
    db.add(menu)
    db.commit()
    db.refresh(menu)
    return menu


def create_menu_item(db: Session, menu_id: UUID, data: MenuItemCreate) -> MenuItem:
    item = MenuItem(
        menu_id=menu_id,
        name=data.name,
        description=data.description,
        price=data.price,
        currency=data.currency,
        category=data.category,
        is_vegetarian=data.is_vegetarian,
        is_vegan=data.is_vegan,
        allergens=data.allergens,
        is_signature=data.is_signature,
        sort_order=data.sort_order,
    )
    db.add(item)
    db.commit()
    db.refresh(item)
    return item


def create_review(db: Session, restaurant_id: UUID, user_id, data: RestaurantReviewCreate) -> RestaurantReview:
    existing = (
        db.query(RestaurantReview)
        .filter(RestaurantReview.restaurant_id == restaurant_id, RestaurantReview.user_id == user_id)
        .first()
    )
    if existing:
        existing.rating = data.rating
        existing.comment = data.comment
        db.commit()
        db.refresh(existing)
        return existing
    review = RestaurantReview(restaurant_id=restaurant_id, user_id=user_id, rating=data.rating, comment=data.comment)
    db.add(review)
    db.commit()
    db.refresh(review)
    return review
