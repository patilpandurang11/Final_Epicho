"""Heritage Recipe Vault models."""

import uuid
from datetime import datetime
from typing import List, Optional

from sqlalchemy import (
    Boolean,
    DateTime,
    ForeignKey,
    Integer,
    String,
    Text,
    func,
)
from sqlalchemy.dialects.postgresql import UUID
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.core.database import Base
from app.models.base import SoftDeleteMixin, TimestampMixin, UUIDMixin


class HeritageRecipe(UUIDMixin, TimestampMixin, SoftDeleteMixin, Base):
    __tablename__ = "heritage_recipes"

    contributor_id: Mapped[uuid.UUID] = mapped_column(
        ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True
    )
    title: Mapped[str] = mapped_column(String(255), nullable=False)
    region: Mapped[Optional[str]] = mapped_column(String(100), nullable=True)
    original_language: Mapped[str] = mapped_column(String(40), default="en", nullable=False)
    translated_title: Mapped[Optional[str]] = mapped_column(String(255), nullable=True)
    story: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    original_measurements: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    standardized_measurements: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    ingredients: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    instructions: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    occasion: Mapped[Optional[str]] = mapped_column(String(100), nullable=True)
    is_verified_by_family: Mapped[bool] = mapped_column(Boolean, default=False, nullable=False)
    verification_status: Mapped[str] = mapped_column(String(40), default="pending", nullable=False)
    # pending | verified | rejected
    is_public: Mapped[bool] = mapped_column(Boolean, default=True, nullable=False)
    likes_count: Mapped[int] = mapped_column(Integer, default=0, nullable=False)

    media: Mapped[List["HeritageMedia"]] = relationship(
        "HeritageMedia", back_populates="recipe", cascade="all, delete-orphan"
    )


class HeritageStory(UUIDMixin, TimestampMixin, SoftDeleteMixin, Base):
    __tablename__ = "heritage_stories"

    contributor_id: Mapped[uuid.UUID] = mapped_column(
        ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True
    )
    title: Mapped[str] = mapped_column(String(255), nullable=False)
    content: Mapped[str] = mapped_column(Text, nullable=False)
    original_language: Mapped[str] = mapped_column(String(40), default="en", nullable=False)
    translated_content: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
    region: Mapped[Optional[str]] = mapped_column(String(100), nullable=True)
    is_public: Mapped[bool] = mapped_column(Boolean, default=True, nullable=False)


class HeritageMedia(UUIDMixin, TimestampMixin, Base):
    __tablename__ = "heritage_media"

    recipe_id: Mapped[uuid.UUID] = mapped_column(
        ForeignKey("heritage_recipes.id", ondelete="CASCADE"), nullable=False, index=True
    )
    media_type: Mapped[str] = mapped_column(String(40), nullable=False)
    file_url: Mapped[str] = mapped_column(Text, nullable=False)
    sort_order: Mapped[int] = mapped_column(Integer, default=0, nullable=False)

    recipe: Mapped["HeritageRecipe"] = relationship("HeritageRecipe", back_populates="media")


class HeritageVerification(UUIDMixin, TimestampMixin, Base):
    __tablename__ = "heritage_verifications"

    recipe_id: Mapped[uuid.UUID] = mapped_column(
        ForeignKey("heritage_recipes.id", ondelete="CASCADE"), unique=True, nullable=False
    )
    verifier_id: Mapped[Optional[uuid.UUID]] = mapped_column(
        ForeignKey("users.id", ondelete="SET NULL"), nullable=True
    )
    status: Mapped[str] = mapped_column(String(40), default="pending", nullable=False)
    verified_at: Mapped[Optional[datetime]] = mapped_column(DateTime(timezone=True), nullable=True)
    notes: Mapped[Optional[str]] = mapped_column(Text, nullable=True)
