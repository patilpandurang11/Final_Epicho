"""Subscription and payment service (mock provider)."""

from datetime import datetime, timedelta, timezone
from typing import Optional
from uuid import UUID

from fastapi import HTTPException, status
from sqlalchemy.orm import Session

from app.core.config import settings
from app.models.subscription import (
    Invoice,
    Payment,
    Subscription,
    SubscriptionEntitlement,
    SubscriptionPlan,
)
from app.models.user import User
from app.schemas.subscription import SubscriptionCheckoutRequest


def list_plans(db: Session):
    return db.query(SubscriptionPlan).filter(SubscriptionPlan.is_deleted == False, SubscriptionPlan.is_active == True).all()  # noqa: E712


def get_plan(db: Session, plan_id: UUID) -> Optional[SubscriptionPlan]:
    return db.query(SubscriptionPlan).filter(SubscriptionPlan.id == plan_id).first()


def checkout(db: Session, user: User, data: SubscriptionCheckoutRequest):
    plan = get_plan(db, data.plan_id)
    if not plan:
        raise HTTPException(status_code=404, detail="Plan not found")
    amount = plan.price_yearly if data.interval == "yearly" else plan.price_monthly
    if not amount:
        raise HTTPException(status_code=400, detail="Plan not available for this interval")
    # Mock payment: always succeed
    payment = Payment(
        user_id=user.id,
        amount=float(amount),
        currency=plan.currency,
        status="completed",
        provider=settings.payment_provider,
        external_reference=f"mock_{user.id}_{plan.id}",
        paid_at=datetime.now(timezone.utc),
    )
    db.add(payment)
    db.flush()
    invoice = Invoice(
        payment_id=payment.id,
        invoice_number=f"INV-{payment.id}",
        amount=float(amount),
        currency=plan.currency,
    )
    db.add(invoice)
    db.flush()
    now = datetime.now(timezone.utc)
    end = now + timedelta(days=365 if data.interval == "yearly" else 30)
    sub = Subscription(
        user_id=user.id,
        plan_id=plan.id,
        status="active",
        current_period_start=now,
        current_period_end=end,
        payment_provider=settings.payment_provider,
        external_reference=payment.external_reference,
    )
    db.add(sub)
    db.flush()
    # entitlements
    entitlements = {
        "ai_quota_monthly": str(plan.ai_quota_monthly),
        "ad_free": "true" if plan.tier in ("premium", "business_pro") else "false",
        "advanced_meal_planning": "true" if plan.tier in ("premium", "business_pro") else "false",
    }
    for feature, value in entitlements.items():
        db.add(SubscriptionEntitlement(user_id=user.id, feature=feature, enabled=True, value=value))
    db.commit()
    return {
        "checkout_url": f"/mock-payment/success?session={payment.external_reference}",
        "session_id": payment.external_reference,
        "subscription_id": str(sub.id),
    }


def current_subscription(db: Session, user: User) -> Optional[Subscription]:
    return (
        db.query(Subscription)
        .filter(Subscription.user_id == user.id, Subscription.is_deleted == False)  # noqa: E712
        .order_by(Subscription.created_at.desc())
        .first()
    )


def cancel_subscription(db: Session, user: User) -> Subscription:
    sub = current_subscription(db, user)
    if not sub:
        raise HTTPException(status_code=404, detail="No active subscription")
    sub.cancel_at_period_end = True
    db.commit()
    db.refresh(sub)
    return sub


def check_entitlement(db: Session, user: User, feature: str) -> bool:
    ent = (
        db.query(SubscriptionEntitlement)
        .filter(SubscriptionEntitlement.user_id == user.id, SubscriptionEntitlement.feature == feature)
        .first()
    )
    return bool(ent and ent.enabled)
