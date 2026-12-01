"""Platform schemas: notifications, moderation, admin."""

from datetime import datetime
from typing import List, Optional
from uuid import UUID

from pydantic import BaseModel


class NotificationOut(BaseModel):
    id: str
    user_id: str
    actor_id: Optional[str]
    type: str
    title: str
    message: Optional[str]
    is_read: bool
    created_at: str

    class Config:
        from_attributes = True


class NotificationMarkRead(BaseModel):
    notification_ids: List[UUID]


class AdminUserOut(BaseModel):
    id: str
    email: str
    full_name: str
    account_type: str
    account_tier: str
    is_active: bool
    is_verified: bool
    created_at: str

    class Config:
        from_attributes = True


class AdminStatsOut(BaseModel):
    total_users: int
    total_recipes: int
    total_posts: int
    total_reels: int
    total_businesses: int
    total_reports: int
