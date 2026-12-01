"""Notification endpoints."""

from typing import List, Optional
from uuid import UUID

from fastapi import APIRouter, Depends, Query

from app.core.dependencies import get_current_user, get_optional_user
from app.core.database import get_db
from app.models.user import User
from app.schemas.platform import NotificationMarkRead, NotificationOut
from app.services.notification_service import create_notification, list_notifications, mark_read
from sqlalchemy.orm import Session

router = APIRouter()


@router.get("/", response_model=List[NotificationOut])
def list_notifications_endpoint(
    skip: int = Query(0, ge=0),
    limit: int = Query(20, ge=1, le=100),
    unread_only: bool = False,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    notifs = list_notifications(db, current_user, skip=skip, limit=limit, unread_only=unread_only)
    return [
        NotificationOut(
            id=str(n.id),
            user_id=str(n.user_id),
            actor_id=str(n.actor_id) if n.actor_id else None,
            type=n.type,
            title=n.title,
            message=n.message,
            is_read=n.is_read,
            created_at=n.created_at.isoformat(),
        )
        for n in notifs
    ]


@router.post("/mark-read")
def mark_read_endpoint(
    payload: NotificationMarkRead,
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    count = mark_read(db, current_user, payload.notification_ids)
    return {"marked_read": count}


@router.post("/test", response_model=NotificationOut)
def create_test_notification(
    title: str = "Test",
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    n = create_notification(db, current_user, type="system", title=title, message="Mock notification")
    return NotificationOut(
        id=str(n.id),
        user_id=str(n.user_id),
        actor_id=str(n.actor_id) if n.actor_id else None,
        type=n.type,
        title=n.title,
        message=n.message,
        is_read=n.is_read,
        created_at=n.created_at.isoformat(),
    )
