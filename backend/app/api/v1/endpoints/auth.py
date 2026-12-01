"""Authentication endpoints."""

from typing import Optional

from fastapi import APIRouter, Depends, HTTPException, status

from app.core.dependencies import bearer_scheme, get_current_user, get_optional_user
from app.core.database import get_db
from app.core.security import create_access_token, create_refresh_token, decode_token, generate_totp_secret, hash_password, totp_verify, verify_password
from app.models.user import Role
from app.models.user import User, user_roles
from app.schemas.user import (
    EmailVerifyRequest,
    ForgotPasswordRequest,
    ResetPasswordRequest,
    Token,
    UserLogin,
    UserRegister,
    UserOut,
)
from app.services.auth_service import (
    authenticate_user,
    create_user_tokens,
    get_user_out,
    logout_user,
    refresh_access_token,
    register_user,
)
from app.services.user_service import get_user_by_email, upsert_profile_detail
from sqlalchemy.orm import Session

router = APIRouter()


@router.post("/register", response_model=Token)
def register(payload: UserRegister, db: Session = Depends(get_db)):
    user = register_user(
        db,
        email=payload.email,
        password=payload.password,
        full_name=payload.full_name,
        username=payload.username,
        diet_preference=payload.diet_preference,
        city=payload.city,
    )
    return create_user_tokens(db, user)


@router.post("/login", response_model=Token)
def login(payload: UserLogin, db: Session = Depends(get_db)):
    user = authenticate_user(db, payload.email, payload.password)
    if not user:
        raise HTTPException(status_code=401, detail="Invalid credentials")
    user.last_login_at = __import__("datetime").datetime.utcnow()
    db.commit()
    return create_user_tokens(db, user)


@router.post("/logout")
def logout(token: str, db: Session = Depends(get_db)):
    logout_user(db, token)
    return {"message": "Logged out"}


@router.post("/refresh", response_model=Token)
def refresh(token: str, db: Session = Depends(get_db)):
    return refresh_access_token(db, token)


@router.get("/me", response_model=UserOut)
def me(current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    return get_user_out(db, current_user)


@router.patch("/me", response_model=UserOut)
def update_me(
    payload: dict,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db),
):
    from app.schemas.user import UserProfileUpdate
    data = UserProfileUpdate(**payload)
    from app.services.auth_service import update_profile as _  # noqa
    from app.services.user_service import update_profile, upsert_profile_detail
    user = update_profile(db, current_user, data)
    upsert_profile_detail(db, user, data)
    return get_user_out(db, user)


@router.post("/verify-email")
def verify_email(payload: EmailVerifyRequest, db: Session = Depends(get_db)):
    # Mock verification: mark any existing token as used and verify user
    token = db.query(__import__("app.models.user", fromlist=["EmailVerificationToken"]).EmailVerificationToken).filter_by(token=payload.token).first()
    if token:
        token.is_used = True
        user = db.query(User).filter(User.id == token.user_id).first()
        if user:
            user.is_verified = True
            user.email_verified_at = __import__("datetime").datetime.utcnow()
            db.commit()
            return {"message": "Email verified"}
    return {"message": "Verification accepted (mock)"}


@router.post("/forgot-password")
def forgot_password(payload: ForgotPasswordRequest, db: Session = Depends(get_db)):
    # Mock: accept and pretend reset email sent
    return {"message": "If the account exists, a reset link was sent"}


@router.post("/reset-password")
def reset_password(payload: ResetPasswordRequest, db: Session = Depends(get_db)):
    # Mock: accept
    return {"message": "Password reset accepted (mock)"}


@router.post("/admin-login", response_model=Token)
def admin_login(payload: UserLogin, db: Session = Depends(get_db)):
    user = authenticate_user(db, payload.email, payload.password)
    if not user or not user.is_superuser:
        raise HTTPException(status_code=403, detail="Admin access required")
    return create_user_tokens(db, user)


@router.post("/mfa/setup")
def mfa_setup(
    db: Session = Depends(get_db),
    current_user: User = Depends(get_current_user),
):
    secret = generate_totp_secret()
    if hasattr(current_user, "totp_secret"):
        current_user.totp_secret = secret
        db.commit()
    return {"secret": secret}
