from typing import Optional

from pydantic import field_validator
from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    APP_NAME: str = "Gym WhatsApp Automation API"
    APP_ENV: str = "development"
    DEBUG: bool = True

    DATABASE_URL: str

    JWT_SECRET_KEY: str
    JWT_REFRESH_SECRET_KEY: str

    ACCESS_TOKEN_EXPIRE_MINUTES: int = 30
    REFRESH_TOKEN_EXPIRE_DAYS: int = 7

    FERNET_SECRET_KEY: str

    ALLOWED_ORIGINS: str = ""

    META_APP_ID: Optional[str] = None
    META_APP_SECRET: Optional[str] = None
    APP_PUBLIC_URL: str = "http://localhost:3000"

    N8N_WEBHOOK_URL: Optional[str] = None

    SENTRY_DSN: Optional[str] = None

    SUPABASE_URL: Optional[str] = None
    SUPABASE_SECRET_KEY: Optional[str] = None
    INTERNAL_SERVICE_SECRET: Optional[str] = None

    model_config = SettingsConfigDict(
        env_file=".env",
        env_file_encoding="utf-8",
        extra="ignore",
    )

    @field_validator("DATABASE_URL", mode="before")
    @classmethod
    def validate_database_url(cls, v: Optional[str]) -> Optional[str]:
        if v and v.startswith("postgresql://"):
            return v.replace("postgresql://", "postgresql+asyncpg://", 1)
        return v

    @property
    def allowed_origins_list(self) -> list[str]:
        if not self.ALLOWED_ORIGINS:
            return []
        v = self.ALLOWED_ORIGINS.strip()
        if (v.startswith("'") and v.endswith("'")) or (v.startswith('"') and v.endswith('"')):
            v = v[1:-1].strip()
        if v.startswith("[") and v.endswith("]"):
            import json
            try:
                json_str = v.replace("'", '"')
                return json.loads(json_str)
            except Exception:
                pass
        return [x.strip() for x in v.split(",") if x.strip()]


settings = Settings()