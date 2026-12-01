"""Business profile models."""

import uuid
from typing import List, Optional
from datetime import datetime

from sqlalchemy import (
    Boolean,
    DateTime,
    ForeignKey,
    Integer,
    String,
    Text,
    UniqueConstraint,
    func,
)
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.core.database import Base
from app.models.base import SoftDeleteMixin, TimestampMixin, UUIDMixin


class BusinessProfile(UUIDMixin, TimestampMixin, SoftDeleteMixin, Base):
    __tablename__ = "business_profiles"

    owner_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True
    )
    subtype: Mapped[str] = mapped_column(String(40), nullable=False)
    # restaurant | nutritionist | chef | food_brand
    legal_name: Mapped[str] = mapped_column(String(255), nullable=False)
    trading_name: Mapped[str] = mapped_column(String(255), nullable=False)
    description: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    website_url: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    contact_email: Mapped[Optional[str]] = mapped_column(String(255), nullable=True)
    contact_phone: Mapped[Optional[str]] = mapped_column(String(30), nullable=True)
    address: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    city: Mapped[Optional[str]] = mapped_column(String(100), nullable=True)
    region: Mapped[Optional[str]] = mapped_column(String(100), nullable=True)
    country: Mapped[str] = mapped_column(String(80), default="India", nullable=False)
    postal_code: Mapped[Optional[str]] = mapped_column(String(20), nullable=True)
    latitude: Mapped[Optional[float]] = mapped_column(nullable=True)
    longitude: Mapped[Optional[float]] = mapped_column(nullable=True)
    is_verified: Mapped[bool] = mapped_column(Boolean, default=False, nullable=False)
    verification_status: Mapped[str] = mapped_column(String(40), default="unverified", nullable=False)
    # unverified | pending | approved | rejected
    subscription_tier: Mapped[str] = mapped_column(String(40), default="free", nullable=False)
    # free | pro
    followers_count: Mapped[int] = mapped_column(Integer, default=0, nullable=False)
    profile_views: Mapped[int] = mapped_column(Integer, default=0, nullable=False)
    logo_url: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    cover_url: Mapped[Optional[str]] = mapped_column(Text, nullable=True)

    owner: Mapped["User"] = relationship("User", back_populates="business_profiles")
    restaurant: Mapped[Optional["RestaurantProfile"]] = relationship(
        "RestaurantProfile", back_populates="business", uselist=False, cascade="all, delete-orphan"
    )
    nutritionist: Mapped[Optional["NutritionistProfile"]] = relationship(
        "NutritionistProfile", back_populates="business", uselist=False, cascade="all, delete-orphan"
    )
    chef: Mapped[Optional["ChefProfile"]] = relationship(
        "ChefProfile", back_populates="business", uselist=False, cascade="all, delete-orphan"
    )
    food_brand: Mapped[Optional["FoodBrandProfile"]] = relationship(
        "FoodBrandProfile", back_populates="business", uselist=False, cascade="all, delete-orphan"
    )
    menus: Mapped[List["Menu"]] = relationship("Menu", back_populates="business", cascade="all, delete-orphan")


class RestaurantProfile(UUIDMixin, TimestampMixin, Base):
    __tablename__ = "restaurant_profiles"

    business_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), ForeignKey("business_profiles.id", ondelete="CASCADE"), unique=True, nullable=False
    )
    cuisine_type: Mapped[Optional[str]] = mapped_column(String(100), nullable=True)
    price_range: Mapped[str] = mapped_column(String(10), default="$$", nullable=False)
    business_hours: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    fssai_license: Mapped[Optional[str]] = mapped_column(String(100), nullable=True)
    signature_dishes: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    qr_menu_url: Mapped[Optional[str]] = mapped_column(Text, nullable=True)

    business: Mapped["BusinessProfile"] = relationship("BusinessProfile", back_populates="restaurant")


class NutritionistProfile(UUIDMixin, TimestampMixin, Base):
    __tablename__ = "nutritionist_profiles"

    business_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), ForeignKey("business_profiles.id", ondelete="CASCADE"), unique=True, nullable=False
    )
    qualification: Mapped[Optional[str]] = mapped_column(String(255), nullable=True)
    specializations: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    license_number: Mapped[Optional[str]] = mapped_column(String(100), nullable=True)
    years_of_experience: Mapped[Optional[int]] = mapped_column(nullable=True)
    consultation_fee: Mapped[Optional[float]] = mapped_column(nullable=True)

    business: Mapped["BusinessProfile"] = relationship("BusinessProfile", back_populates="nutritionist")


class ChefProfile(UUIDMixin, TimestampMixin, Base):
    __tablename__ = "chef_profiles"

    business_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), ForeignKey("business_profiles.id", ondelete="CASCADE"), unique=True, nullable=False
    )
    cuisine_specialization: Mapped[Optional[str]] = mapped_column(String(100), nullable=True)
    years_of_experience: Mapped[Optional[int]] = mapped_column(nullable=True)
    portfolio_url: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    Michelin_star: Mapped[bool] = mapped_column(Boolean, default=False, nullable=False)

    business: Mapped["BusinessProfile"] = relationship("BusinessProfile", back_populates="chef")


class FoodBrandProfile(UUIDMixin, TimestampMixin, Base):
    __tablename__ = "food_brand_profiles"

    business_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), ForeignKey("business_profiles.id", ondelete="CASCADE"), unique=True, nullable=False
    )
    product_category: Mapped[Optional[str]] = mapped_column(String(100), nullable=True)
    founded_year: Mapped[Optional[int]] = mapped_column(nullable=True)
    hq_city: Mapped[Optional[str]] = mapped_column(String(100), nullable=True)

    business: Mapped["BusinessProfile"] = relationship("BusinessProfile", back_populates="food_brand")


class BusinessMember(UUIDMixin, TimestampMixin, Base):
    __tablename__ = "business_members"

    business_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), ForeignKey("business_profiles.id", ondelete="CASCADE"), nullable=False
    )
    user_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), ForeignKey("users.id", ondelete="CASCADE"), nullable=False
    )
    role: Mapped[str] = mapped_column(String(80), default="member", nullable=False)
    # owner | manager | staff
    joined_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now(), nullable=False
    )

    __table_args__ = (UniqueConstraint("business_id", "user_id", name="uq_business_member"),)


class BusinessDocument(UUIDMixin, TimestampMixin, SoftDeleteMixin, Base):
    __tablename__ = "business_documents"

    business_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), ForeignKey("business_profiles.id", ondelete="CASCADE"), nullable=False
    )
    document_type: Mapped[str] = mapped_column(String(80), nullable=False)
    file_url: Mapped[str] = mapped_column(Text, nullable=False)
    is_verified: Mapped[bool] = mapped_column(Boolean, default=False, nullable=False)
    uploaded_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), server_default=func.now(), nullable=False
    )


class BusinessVerification(UUIDMixin, TimestampMixin, Base):
    __tablename__ = "business_verifications"

    business_id: Mapped[uuid.UUID] = mapped_column(
        UUID(as_uuid=True), ForeignKey("business_profiles.id", ondelete="CASCADE"), unique=True, nullable=False
    )
    status: Mapped[str] = mapped_column(String(40), default="pending", nullable=False)
    # pending | approved | rejected
    verified_at: Mapped[Optional[datetime]] = mapped_column(DateTime(timezone=True), nullable=True)
    verified_by: Mapped[Optional[uuid.UUID]] = mapped_column(UUID(as_uuid=True), nullable=True)
    notes: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
