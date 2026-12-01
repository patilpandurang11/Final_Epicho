"""Admin endpoints."""

from typing import List, Optional
from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, Query

from app.core.dependencies import require_permission, require_roles
from app.core.database import get_db
from app.models.user import Permission, Role, User
from app.schemas.platform import AdminStatsOut
from app.schemas.user import RoleOut
from app.services.admin_service import list_reports, list_users, moderate_report, stats
from sqlalchemy.orm import Session

router = APIRouter()


def _ensure_seed_roles(db: Session):
    seeds = [
        ("super_admin", "Super Administrator", "Full platform access"),
        ("technical_admin", "Technical Admin", "System and infrastructure"),
        ("content_moderator", "Content Moderator", "Moderate user content"),
        ("verification_admin", "Verification Admin", "Review business verification"),
        ("ranking_admin", "Ranking Admin", "Manage rankings"),
        ("finance_admin", "Finance Admin", "Payments and subscriptions"),
        ("support_admin", "Support Admin", "User support"),
        ("analytics_admin", "Analytics Admin", "Platform analytics"),
        ("community_user", "Community User", "Standard registered user"),
    ]
    for name, display, desc in seeds:
        if not db.query(Role).filter(Role.name == name).first():
            db.add(Role(name=name, display_name=display, description=desc, is_system=True))
    db.commit()


@router.get("/overview", response_model=AdminStatsOut)
def overview(
    db: Session = Depends(get_db),
    _: User = Depends(require_roles("super_admin", "technical_admin", "analytics_admin")),
):
    return stats(db)


@router.get("/stats", response_model=AdminStatsOut)
def stats_alias(
    db: Session = Depends(get_db),
    _: User = Depends(require_roles("super_admin", "technical_admin", "analytics_admin")),
):
    return stats(db)


@router.get("/roles", response_model=List[RoleOut])
def list_roles_endpoint(
    db: Session = Depends(get_db),
    _: User = Depends(require_permission("roles:read")),
):
    _ensure_seed_roles(db)
    return db.query(Role).all()


@router.get("/users")
def list_users_endpoint(
    skip: int = Query(0, ge=0),
    limit: int = Query(20, ge=1, le=100),
    db: Session = Depends(get_db),
    _: User = Depends(require_permission("users:read")),
):
    return list_users(db, skip=skip, limit=limit)


@router.get("/reports")
def list_reports_endpoint(
    skip: int = Query(0, ge=0),
    limit: int = Query(20, ge=1, le=100),
    db: Session = Depends(get_db),
    _: User = Depends(require_permission("moderation:read")),
):
    return list_reports(db, skip=skip, limit=limit)


@router.post("/reports/{report_id}/moderate")
def moderate_report_endpoint(
    report_id: UUID,
    action: str,
    db: Session = Depends(get_db),
    current_user: User = Depends(require_permission("moderation:write")),
):
    return moderate_report(db, report_id, action, current_user.id)
