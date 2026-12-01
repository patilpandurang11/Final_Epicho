"""Subscription and payment schemas."""

from datetime import datetime
from typing import List, Optional
from uuid import UUID

from pydantic import BaseModel


class SubscriptionPlanOut(BaseModel):
    id: str
    name: str
    tier: str
    description: Optional[str]
    price_monthly: Optional[float]
    price_yearly: Optional[float]
    currency: str
    ai_quota_monthly: int
    is_active: bool
    features: Optional[str]

    class Config:
        from_attributes = True


class SubscriptionOut(BaseModel):
    id: str
    user_id: str
    plan_id: str
    status: str
    current_period_start: str
    current_period_end: str
    cancel_at_period_end: bool
    payment_provider: str

    class Config:
        from_attributes = True


class SubscriptionCheckoutRequest(BaseModel):
    plan_id: UUID
    interval: str = "monthly"


class SubscriptionCheckoutResponse(BaseModel):
    checkout_url: str
    session_id: str


class PaymentOut(BaseModel):
    id: str
    amount: float
    currency: str
    status: str
    provider: str
    paid_at: Optional[str]

    class Config:
        from_attributes = True


class EntitlementCheck(BaseModel):
    feature: str
    enabled: bool
    value: Optional[str]
