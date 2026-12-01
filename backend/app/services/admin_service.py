"""Admin service."""

from typing import Optional
from uuid import UUID

from fastapi import HTTPException, status
from sqlalchemy.orm import Session

from app.models.business import BusinessProfile
from app.models.platform import AuditLog, ModerationAction, SystemSetting
from app.models.recipe import Recipe
from app.models.social import Post, Reel, Report
from app.models.user import User
from app.schemas.platform import AdminStatsOut


def stats(db: Session) -> AdminStatsOut:
    return AdminStatsOut(
        total_users=db.query(User).count(),
        total_recipes=db.query(Recipe).count(),
        total_posts=db.query(Post).count(),
        total_reels=db.query(Reel).count(),
        total_businesses=db.query(BusinessProfile).count(),
        total_reports=db.query(Report).count(),
    )


def list_users(db: Session, skip: int = 0, limit: int = 50):
    return db.query(User).order_by(User.created_at.desc()).offset(skip).limit(limit).all()


def list_reports(db: Session, skip: int = 0, limit: int = 50):
    return db.query(Report).order_by(Report.created_at.desc()).offset(skip).limit(limit).all()


def moderate_report(db: Session, report_id: UUID, action: str, actor_id: UUID):
    report = db.query(Report).filter(Report.id == report_id).first()
    if not report:
        raise HTTPException(status_code=404, detail="Report not found")
    report.status = action
    db.add(ModerationAction(actor_id=actor_id, target_type="report", target_id=report_id, action=action))
    db.add(AuditLog(actor_id=actor_id, action=f"moderate_{action}", resource_type="report", resource_id=report_id))
    db.commit()
    return report
