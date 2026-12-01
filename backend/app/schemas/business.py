"""Business profile schemas."""

from typing import List, Optional
from uuid import UUID

from pydantic import BaseModel


class BusinessProfileBase(BaseModel):
    legal_name: str
    trading_name: str
    subtype: str
    description: Optional[str] = None
    website_url: Optional[str] = None
    contact_email: Optional[str] = None
    contact_phone: Optional[str] = None
    address: Optional[str] = None
    city: Optional[str] = None
    region: Optional[str] = None
    country: str = "India"
    postal_code: Optional[str] = None


class BusinessProfileCreate(BusinessProfileBase):
    pass


class BusinessProfileUpdate(BaseModel):
    legal_name: Optional[str] = None
    trading_name: Optional[str] = None
    description: Optional[str] = None
    website_url: Optional[str] = None
    contact_email: Optional[str] = None
    contact_phone: Optional[str] = None
    address: Optional[str] = None
    city: Optional[str] = None
    region: Optional[str] = None
    country: Optional[str] = None
    postal_code: Optional[str] = None
    logo_url: Optional[str] = None
    cover_url: Optional[str] = None


class BusinessProfileOut(BaseModel):
    id: str
    owner_id: str
    subtype: str
    legal_name: str
    trading_name: str
    description: Optional[str]
    website_url: Optional[str]
    contact_email: Optional[str]
    contact_phone: Optional[str]
    address: Optional[str]
    city: Optional[str]
    region: Optional[str]
    country: str
    postal_code: Optional[str]
    is_verified: bool
    verification_status: str
    subscription_tier: str
    followers_count: int
    profile_views: int
    logo_url: Optional[str]
    cover_url: Optional[str]
    created_at: str
    updated_at: str

    class Config:
        from_attributes = True


class RestaurantProfileBase(BaseModel):
    cuisine_type: Optional[str] = None
    price_range: Optional[str] = None
    business_hours: Optional[str] = None
    fssai_license: Optional[str] = None
    signature_dishes: Optional[str] = None
    qr_menu_url: Optional[str] = None


class RestaurantProfileOut(BaseModel):
    id: str
    business_id: str
    cuisine_type: Optional[str]
    price_range: str
    business_hours: Optional[str]
    fssai_license: Optional[str]
    signature_dishes: Optional[str]
    qr_menu_url: Optional[str]

    class Config:
        from_attributes = True


class VerificationRequestCreate(BaseModel):
    type: str


class VerificationRequestOut(BaseModel):
    id: str
    user_id: str
    type: str
    status: str
    submitted_at: str
    reviewed_at: Optional[str]
    rejection_reason: Optional[str]

    class Config:
        from_attributes = True
