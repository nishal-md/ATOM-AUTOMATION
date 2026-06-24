import logging
import uuid
from typing import AsyncGenerator, Optional
from fastapi import Depends, HTTPException, status, Header
from fastapi.security import OAuth2PasswordBearer
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import AsyncSessionLocal

logger = logging.getLogger(__name__)

from app.config import settings
from app.utils.security import decode_access_token
from app.models.user import User
from app.models.gym import Gym
from app.models.automation import AutomationConfig
from app.models.audit_log import AuditLog
from app.core.enums import AuditAction
from jose import JWTError

# Define the OAuth2 scheme for token retrieval
# Token URL points to the versioned login router
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="api/v1/auth/login", auto_error=False)


async def get_db() -> AsyncGenerator[AsyncSession, None]:
    """
    Dependency helper that yields an async database session.
    Ensures that database sessions are closed correctly after request completion.
    """
    async with AsyncSessionLocal() as session:
        try:
            yield session
        except Exception as e:
            logger.error(f"Database session exception: {e}")
            await session.rollback()
            raise
        finally:
            await session.close()


async def get_current_user(
    db: AsyncSession = Depends(get_db),
    authorization: Optional[str] = Header(None),
    x_user_id: Optional[str] = Header(None, alias="X-User-ID"),
    x_user_email: Optional[str] = Header(None, alias="X-User-Email"),
    x_user_name: Optional[str] = Header(None, alias="X-User-Name"),
    token: Optional[str] = Depends(oauth2_scheme),
) -> User:
    """
    Retrieves the currently logged-in user by either validating internal Next.js proxy headers
    (SUPABASE_SECRET_KEY + X-User-ID) or fallback to local JWT access token.
    Automatically creates User, Gym, and AutomationConfig if authenticated via Supabase proxy
    but not yet created in PostgreSQL.
    """
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="Could not validate credentials",
        headers={"WWW-Authenticate": "Bearer"},
    )

    # 1. Check for Next.js internal proxy headers (server-to-server)
    if authorization and x_user_id:
        expected = f"Bearer {settings.INTERNAL_SERVICE_SECRET}"
        if authorization == expected:
            try:
                user_id = uuid.UUID(x_user_id)
                user = await db.get(User, user_id)
                if not user:
                    # User exists in Supabase but not yet synced to backend. Auto-sync!
                    email = x_user_email or f"oauth-{user_id}@supabase.com"
                    user = User(
                        id=user_id,
                        email=email,
                        password_hash="",  # Authenticated externally
                    )
                    db.add(user)
                    await db.flush()

                    owner_name = x_user_name or email.split("@")[0].capitalize()
                    gym_name = x_user_name if x_user_name else f"{owner_name} Business"
                    gym = Gym(
                        user_id=user.id,
                        gym_name=gym_name,
                        owner_name=owner_name,
                        phone="",
                    )
                    db.add(gym)
                    await db.flush()

                    config = AutomationConfig(
                        gym_id=gym.id,
                        membership_reminder_enabled=False,
                        rag_bot_enabled=False,
                    )
                    db.add(config)
                    await db.commit()

                    # Audit log for user registration/sync
                    audit_log = AuditLog(
                        user_id=user.id,
                        gym_id=gym.id,
                        action=AuditAction.USER_REGISTERED,
                        log_metadata={"email": email, "sync": "auto"},
                    )
                    db.add(audit_log)
                    await db.commit()

                    await db.refresh(user)
                return user
            except (ValueError, TypeError) as e:
                logger.error(f"Error auto-syncing Supabase user: {e}")
                raise HTTPException(
                    status_code=status.HTTP_401_UNAUTHORIZED,
                    detail="Invalid X-User-ID payload format",
                )
        else:
            raise HTTPException(
                status_code=status.HTTP_401_UNAUTHORIZED,
                detail="Invalid service token signature",
            )

    # 2. Fallback to decoding local JWT access token
    if not token:
        raise credentials_exception

    try:
        payload = decode_access_token(token)
        user_id_str: Optional[str] = payload.get("sub")
        if not user_id_str:
            raise credentials_exception
        user_id = uuid.UUID(user_id_str)
    except (JWTError, ValueError):
        raise credentials_exception

    user = await db.get(User, user_id)
    if not user:
        raise credentials_exception

    return user
