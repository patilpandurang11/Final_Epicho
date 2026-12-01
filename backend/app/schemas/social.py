"""Social networking schemas."""

from typing import List, Optional
from uuid import UUID

from pydantic import BaseModel, Field


class PostBase(BaseModel):
    caption: Optional[str] = None
    is_public: bool = True


class PostCreate(PostBase):
    pass


class PostUpdate(BaseModel):
    caption: Optional[str] = None
    is_public: Optional[bool] = None


class PostMediaOut(BaseModel):
    id: str
    media_type: str
    file_url: str
    thumbnail_url: Optional[str] = None
    duration_seconds: Optional[float] = None
    width: Optional[int] = None
    height: Optional[int] = None
    sort_order: int

    class Config:
        from_attributes = True


class PostOut(BaseModel):
    id: str
    author_id: str
    caption: Optional[str]
    is_public: bool
    likes_count: int
    comments_count: int
    shares_count: int
    saves_count: int
    views_count: int
    created_at: str
    media: List[PostMediaOut] = []
    is_liked: bool = False
    is_saved: bool = False

    class Config:
        from_attributes = True


class ReelBase(BaseModel):
    caption: Optional[str] = None
    is_public: bool = True


class ReelCreate(ReelBase):
    video_url: str
    thumbnail_url: Optional[str] = None
    duration_seconds: Optional[float] = None
    linked_recipe_id: Optional[UUID] = None


class ReelOut(BaseModel):
    id: str
    author_id: str
    caption: Optional[str]
    video_url: str
    thumbnail_url: Optional[str]
    duration_seconds: Optional[float]
    is_public: bool
    likes_count: int
    comments_count: int
    shares_count: int
    saves_count: int
    views_count: int
    linked_recipe_id: Optional[UUID]
    ai_extracted: bool
    created_at: str
    is_liked: bool = False
    is_saved: bool = False

    class Config:
        from_attributes = True


class CommentBase(BaseModel):
    content: str


class CommentCreate(CommentBase):
    post_id: Optional[UUID] = None
    reel_id: Optional[UUID] = None
    parent_id: Optional[UUID] = None


class CommentOut(BaseModel):
    id: str
    author_id: str
    content: str
    likes_count: int
    created_at: str
    is_liked: bool = False

    class Config:
        from_attributes = True


class LikeCreate(BaseModel):
    post_id: Optional[UUID] = None
    reel_id: Optional[UUID] = None
    comment_id: Optional[UUID] = None
    recipe_id: Optional[UUID] = None


class LikeOut(BaseModel):
    liked: bool


class SaveCreate(BaseModel):
    post_id: Optional[UUID] = None
    reel_id: Optional[UUID] = None
    recipe_id: Optional[UUID] = None


class SaveOut(BaseModel):
    saved: bool


class FollowCreate(BaseModel):
    followee_id: UUID


class FollowOut(BaseModel):
    following: bool
