from slowapi import Limiter
from slowapi.util import get_remote_address

# Initialize the Limiter object as a singleton.
# This prevents circular dependencies when importing the rate-limiter in routes.
limiter = Limiter(key_func=get_remote_address, default_limits=["100/minute"])
