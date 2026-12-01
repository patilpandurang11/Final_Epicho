"""Rankings and Hidden Gems service."""

from typing import Optional
from uuid import UUID

from fastapi import HTTPException, status
from sqlalchemy.orm import Session

from app.models.ranking import HiddenGem, Ranking, RankingEntry, RankingVote
from app.models.user import User
from app.schemas.ranking import RankingCreate, RankingVoteCreate


def create_ranking(db: Session, data: RankingCreate) -> Ranking:
    ranking = Ranking(
        name=data.name,
        category=data.category,
        region=data.region,
        cuisine=data.cuisine,
        period_type=data.period_type,
        period_start=data.period_start,
        period_end=data.period_end,
        is_sponsored=data.is_sponsored,
        methodology=data.methodology,
    )
    db.add(ranking)
    db.commit()
    db.refresh(ranking)
    return ranking


def list_rankings(db: Session, skip: int = 0, limit: int = 20):
    return db.query(Ranking).filter(Ranking.is_deleted == False).order_by(Ranking.created_at.desc()).offset(skip).limit(limit).all()


def get_ranking(db: Session, ranking_id: UUID) -> Optional[Ranking]:
    return db.query(Ranking).filter(Ranking.id == ranking_id, Ranking.is_deleted == False).first()  # noqa: E712


def vote_ranking(db: Session, user: User, data: RankingVoteCreate) -> bool:
    existing = (
        db.query(RankingVote)
        .filter(
            RankingVote.user_id == user.id,
            RankingVote.ranking_id == data.ranking_id,
            RankingVote.entity_type == data.entity_type,
            RankingVote.entity_id == data.entity_id,
        )
        .first()
    )
    if existing:
        db.delete(existing)
        db.commit()
        return False
    db.add(RankingVote(ranking_id=data.ranking_id, user_id=user.id, entity_type=data.entity_type, entity_id=data.entity_id))
    db.commit()
    return True


def list_hidden_gems(db: Session, skip: int = 0, limit: int = 20):
    return db.query(HiddenGem).filter(HiddenGem.is_active == True).order_by(HiddenGem.selected_at.desc()).offset(skip).limit(limit).all()  # noqa: E712
