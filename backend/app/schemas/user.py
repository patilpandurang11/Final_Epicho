"""User and authentication schemas."""

from typing import List, Optional

from pydantic import BaseModel, EmailStr, Field


class UserRegister(BaseModel):
    email: EmailStr
    password: str = Field(min_length=8)
    full_name: str = Field(min_length=1, max_length=255)
    username: Optional[str] = Field(default=None, max_length=80)
    diet_preference: Optional[str] = None
    city: Optional[str] = None


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class Token(BaseModel):
    access_token: str
    refresh_token: str
    token_type: str = "bearer"


class TokenRefresh(BaseModel):
    refresh_token: str


class UserProfileUpdate(BaseModel):
    full_name: Optional[str] = Field(default=None, max_length=255)
    bio: Optional[str] = None
    username: Optional[str] = Field(default=None, max_length=80)
    city: Optional[str] = None
    dietary_preference: Optional[str] = None
    preferred_language: Optional[str] = None
    theme_preference: Optional[str] = None
    health_data_consent: Optional[bool] = None


class UserProfileOut(BaseModel):
    diet_preference: Optional[str] = None
    dietary_restrictions: Optional[str] = None
    dislikes: Optional[str] = None
    available_equipment: Optional[str] = None
    city: Optional[str] = None
    preferred_language: str
    health_data_consent: bool
    theme_preference: str
    followers_count: int
    profile_views: int

    class Config:
        from_attributes = True


class UserOut(BaseModel):
    user_id: str
    email: str
    full_name: str
    username: Optional[str] = None
    account_tier: str
    account_type: str
    is_verified: bool
    is_active: bool
    avatar_url: Optional[str] = None
    profile: Optional[UserProfileOut] = None

    class Config:
        from_attributes = True


class RoleOut(BaseModel):
    name: str
    display_name: str
    description: Optional[str] = None

    class Config:
        from_attributes = True


class PermissionOut(BaseModel):
    name: str
    resource: str
    action: str
    description: Optional[str] = None

    class Config:
        from_attributes = True


class EmailVerifyRequest(BaseModel):
    token: str


class ForgotPasswordRequest(BaseModel):
    email: EmailStr


class ResetPasswordRequest(BaseModel):
    token: str
    new_password: str = Field(min_length=8)
