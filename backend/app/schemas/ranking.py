"""Rankings and Hidden Gems schemas."""

from datetime import datetime
from typing import List, Optional
from uuid import UUID

from pydantic import BaseModel


class RankingBase(BaseModel):
    name: str
    category: str
    region: Optional[str] = None
    cuisine: Optional[str] = None
    period_type: str = "monthly"
    period_start: datetime
    period_end: datetime
    is_sponsored: bool = False
    methodology: Optional[str] = None


class RankingCreate(RankingBase):
    pass


class RankingOut(BaseModel):
    id: str
    name: str
    category: str
    region: Optional[str]
    cuisine: Optional[str]
    period_type: str
    period_start: str
    period_end: str
    is_sponsored: bool
    methodology: Optional[str]
    created_at: str

    class Config:
        from_attributes = True


class RankingEntryOut(BaseModel):
    id: str
    ranking_id: str
    entity_type: str
    entity_id: str
    score: float
    rank_position: int
    vote_count: int

    class Config:
        from_attributes = True


class RankingVoteCreate(BaseModel):
    ranking_id: UUID
    entity_type: str
    entity_id: UUID


class HiddenGemOut(BaseModel):
    id: str
    entity_type: str
    entity_id: str
    selected_at: str
    reason: Optional[str]
    is_active: bool

    class Config:
        from_attributes = True
