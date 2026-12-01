"""EpiCho application configuration using pydantic-settings."""

from functools import lru_cache
from typing import List, Optional

from pydantic import Field
from pydantic_settings import BaseSettings


class Settings(BaseSettings):
    # Application
    app_name: str = "EpiCho"
    app_env: str = "development"
    backend_url: str = "http://localhost:8000"
    frontend_url: str = "http://localhost:3000"

    # Database
    database_url: str = Field(
        "postgresql+psycopg://epicho:@127.0.0.1:5433/epicho_dev"
    )
    test_database_url: str = Field(
        "postgresql+psycopg://epicho:@127.0.0.1:5433/epicho_test"
    )

    # Redis
    redis_url: Optional[str] = None

    # Security
    secret_key: str = "change-me-to-a-long-random-secret"
    jwt_secret: str = "change-me-to-a-long-random-jwt-secret"
    jwt_algorithm: str = "HS256"
    access_token_expire_minutes: int = 30
    refresh_token_expire_days: int = 7

    # AI Kitchen
    ai_provider: str = "mock"
    ai_api_key: Optional[str] = None
    ai_base_url: Optional[str] = None
    ai_default_model: str = "mock-culinary-v1"

    # Media storage
    media_storage_type: str = "local"
    media_storage_path: str = "/tmp/kilo/epicho_uploads"
    media_base_url: str = "http://localhost:8000/media"

    # Payments
    payment_provider: str = "mock"
    payment_public_key: Optional[str] = None
    payment_secret_key: Optional[str] = None
    payment_webhook_secret: Optional[str] = None

    # Email
    smtp_host: Optional[str] = None
    smtp_port: Optional[int] = None
    smtp_user: Optional[str] = None
    smtp_password: Optional[str] = None
    smtp_from: str = "noreply@epicho.in"

    # Rate limiting
    rate_limit_auth: str = "5/minute"
    rate_limit_general: str = "60/minute"

    # Feature flags
    enable_email_verification: bool = False
    enable_mfa: bool = False

    model_config = {"env_file": ".env", "env_file_encoding": "utf-8", "extra": "ignore"}


@lru_cache()
def get_settings() -> Settings:
    return Settings()


settings = get_settings()
