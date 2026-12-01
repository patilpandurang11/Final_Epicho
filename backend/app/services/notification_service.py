"""Notification service."""

from typing import List
from uuid import UUID

from sqlalchemy.orm import Session

from app.models.platform import Notification
from app.models.user import User


def create_notification(db: Session, user: User, type: str, title: str, message: str = None, actor_id=None) -> Notification:
    notif = Notification(
        user_id=user.id,
        actor_id=actor_id,
        type=type,
        title=title,
        message=message,
    )
    db.add(notif)
    db.commit()
    db.refresh(notif)
    return notif


def list_notifications(db: Session, user: User, skip: int = 0, limit: int = 20, unread_only: bool = False):
    q = db.query(Notification).filter(Notification.user_id == user.id, Notification.is_deleted == False)  # noqa: E712
    if unread_only:
        q = q.filter(Notification.is_read == False)  # noqa: E712
    return q.order_by(Notification.created_at.desc()).offset(skip).limit(limit).all()


def mark_read(db: Session, user: User, notification_ids: List[UUID]) -> int:
    count = 0
    for nid in notification_ids:
        n = db.query(Notification).filter(Notification.id == nid, Notification.user_id == user.id).first()
        if n and not n.is_read:
            n.is_read = True
            count += 1
    db.commit()
    return count
