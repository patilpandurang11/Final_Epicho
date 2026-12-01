"""Blogs / articles endpoints (public discovery)."""

from typing import List, Optional
from uuid import UUID

from fastapi import APIRouter, Depends, Query

from app.core.dependencies import get_optional_user
from app.core.database import get_db
from app.models.article import Article
from app.models.user import User
from sqlalchemy.orm import Session

router = APIRouter()


@router.get("/", response_model=List[dict])
def list_blogs(
    skip: int = Query(0, ge=0),
    limit: int = Query(20, ge=1, le=100),
    db: Session = Depends(get_db),
    _: Optional[User] = Depends(get_optional_user),
):
    articles = (
        db.query(Article)
        .filter(Article.is_deleted == False, Article.is_published == True)  # noqa: E712
        .order_by(Article.created_at.desc())
        .offset(skip)
        .limit(limit)
        .all()
    )
    return [
        {
            "id": str(a.id),
            "author_id": str(a.author_id),
            "title": a.title,
            "slug": a.slug,
            "summary": a.summary,
            "cover_image_url": a.cover_image_url,
            "is_published": a.is_published,
            "reads_count": a.reads_count,
            "created_at": a.created_at.isoformat(),
        }
        for a in articles
    ]
