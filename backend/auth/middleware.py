from flask import request, g
from backend.auth.auth_service import AuthFailure, ClerkAuthService
from backend.utils.logger import get_logger

logger = get_logger("clerk_middleware")

def clerk_middleware():
    """
    Middleware to intercept request and verify Clerk JWT if provided.
    Populates g.user with CurrentUser.
    """
    auth_header = request.headers.get("Authorization")
    
    g.user = None
    g.auth_error = "token_missing"
    parts = auth_header.split() if auth_header else []
    if len(parts) == 2 and parts[0].lower() == "bearer":
        token = parts[1]
        try:
            user = ClerkAuthService.verify_token(token)
            g.user = user
        except AuthFailure as e:
            g.auth_error = e.code
        except Exception:
            g.auth_error = "token_invalid"
