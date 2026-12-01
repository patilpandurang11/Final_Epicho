"""Restaurant discovery and review schemas."""

from datetime import datetime
from typing import List, Optional
from uuid import UUID
from decimal import Decimal

from pydantic import BaseModel


class MenuItemBase(BaseModel):
    name: str
    description: Optional[str] = None
    price: Optional[Decimal] = None
    currency: str = "INR"
    category: Optional[str] = None
    is_vegetarian: bool = True
    is_vegan: bool = False
    allergens: Optional[str] = None
    is_signature: bool = False
    sort_order: int = 0


class MenuItemCreate(MenuItemBase):
    pass


class MenuItemOut(MenuItemBase):
    id: str
    menu_id: str

    class Config:
        from_attributes = True


class MenuBase(BaseModel):
    name: str
    description: Optional[str] = None


class MenuCreate(MenuBase):
    pass


class MenuOut(BaseModel):
    id: str
    business_id: str
    name: str
    description: Optional[str]
    is_active: bool
    items: List[MenuItemOut] = []
    created_at: str

    class Config:
        from_attributes = True


class RestaurantReviewBase(BaseModel):
    rating: int
    comment: Optional[str] = None


class RestaurantReviewCreate(RestaurantReviewBase):
    pass


class RestaurantReviewOut(BaseModel):
    id: str
    restaurant_id: str
    user_id: str
    rating: int
    comment: Optional[str]
    owner_reply: Optional[str]
    created_at: str

    class Config:
        from_attributes = True


class RestaurantOfferBase(BaseModel):
    title: str
    description: Optional[str] = None
    starts_at: datetime
    ends_at: datetime


class RestaurantOfferOut(BaseModel):
    id: str
    restaurant_id: str
    title: str
    description: Optional[str]
    starts_at: str
    ends_at: str
    is_active: bool

    class Config:
        from_attributes = True
