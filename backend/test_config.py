from app.config import settings
print("DB URL:", settings.DATABASE_URL[:80] if settings.DATABASE_URL else "MISSING")
print("Supabase URL:", settings.SUPABASE_URL)
print("Has secret key:", bool(settings.SUPABASE_SECRET_KEY))
print("Secret key prefix:", (settings.SUPABASE_SECRET_KEY or "")[:20])
