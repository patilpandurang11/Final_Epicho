"""Heritage Recipe Vault schemas."""

from typing import List, Optional
from uuid import UUID
from datetime import datetime

from pydantic import BaseModel


class HeritageMediaBase(BaseModel):
    media_type: str
    file_url: str
    sort_order: int = 0


class HeritageMediaCreate(HeritageMediaBase):
    pass


class HeritageMediaOut(HeritageMediaBase):
    id: str
    recipe_id: str

    class Config:
        from_attributes = True


class HeritageRecipeBase(BaseModel):
    title: str
    region: Optional[str] = None
    original_language: str = "en"
    translated_title: Optional[str] = None
    story: Optional[str] = None
    original_measurements: Optional[str] = None
    standardized_measurements: Optional[str] = None
    ingredients: Optional[str] = None
    instructions: Optional[str] = None
    occasion: Optional[str] = None
    is_public: bool = True


class HeritageRecipeCreate(HeritageRecipeBase):
    media: List[HeritageMediaCreate] = []


class HeritageRecipeUpdate(BaseModel):
    title: Optional[str] = None
    region: Optional[str] = None
    story: Optional[str] = None
    is_public: Optional[bool] = None


class HeritageRecipeOut(BaseModel):
    id: str
    contributor_id: str
    title: str
    region: Optional[str]
    original_language: str
    translated_title: Optional[str]
    story: Optional[str]
    original_measurements: Optional[str]
    standardized_measurements: Optional[str]
    ingredients: Optional[str]
    instructions: Optional[str]
    occasion: Optional[str]
    is_verified_by_family: bool
    verification_status: str
    is_public: bool
    likes_count: int
    created_at: str
    media: List[HeritageMediaOut] = []

    class Config:
        from_attributes = True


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
