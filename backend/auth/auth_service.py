import jwt
from time import monotonic
import requests
from jwt.algorithms import RSAAlgorithm
from flask import current_app

from backend.utils.logger import get_logger
from backend.auth.user_context import CurrentUser

logger = get_logger("auth_service")

class AuthFailure(ValueError):
    def __init__(self, code):
        self.code = code
        super().__init__(code)

class ClerkAuthService:
    @staticmethod
    def expected_issuer():
        issuer = current_app.config["CLERK_JWT_ISSUER"].strip().rstrip("/")
        host = current_app.config["CLERK_FRONTEND_API"].strip().rstrip("/").removeprefix("https://")
        if issuer == f"https://{host}/.well-known/jwks.json":
            return f"https://{host}"
        return issuer

    _jwks_cache = None
    _fetched_at = 0
    _source = None

    @classmethod
    def get_jwks(cls):
        source = current_app.config.get("CLERK_FRONTEND_API")
        if cls._jwks_cache is None or cls._source != source or monotonic() - cls._fetched_at > 300:
            clerk_frontend = current_app.config.get("CLERK_FRONTEND_API", "").strip().strip("/")
            if not clerk_frontend:
                raise ValueError("CLERK_FRONTEND_API is not configured")

            # Strip any existing protocol prefix — we always add https://
            for prefix in ("https://", "http://"):
                if clerk_frontend.startswith(prefix):
                    clerk_frontend = clerk_frontend[len(prefix):]

            jwks_url = f"https://{clerk_frontend}/.well-known/jwks.json"
            logger.info(f"Fetching JWKS from: {jwks_url}")

            try:
                response = requests.get(jwks_url, timeout=10)
                response.raise_for_status()
                cls._jwks_cache = response.json()
                cls._fetched_at = monotonic()
                cls._source = source
            except Exception as e:
                logger.error(f"Failed to fetch JWKS: {e}")
                raise

        return cls._jwks_cache

    @classmethod
    def clear_jwks_cache(cls):
        """Clear cached JWKS (e.g. after key rotation)."""
        cls._jwks_cache = None

    @classmethod
    def verify_token(cls, token: str) -> CurrentUser:
        try:
            kid = jwt.get_unverified_header(token)['kid']
            jwks = cls.get_jwks()
            jwk = next((k for k in jwks["keys"] if k.get("kid") == kid), None)
            if not jwk:
                raise AuthFailure("signing_key_unknown")
            key = RSAAlgorithm.from_jwk(jwk)

            payload = jwt.decode(
                token,
                key=key,
                algorithms=['RS256'],
                issuer=cls.expected_issuer(),
                options={"require": ["exp", "sub", "sid", "iss"]}
            )

            origin = current_app.config.get("FRONTEND_URL")
            if origin and payload.get("azp") != origin.strip().rstrip("/"):
                raise AuthFailure("origin_mismatch")
            user_id = payload.get("sub")
            session_id = payload.get("sid", "")
            roles = payload.get("roles", [])
            metadata = payload.get("metadata", {})

            return CurrentUser(
                user_id=user_id,
                session_id=session_id,
                roles=roles,
                metadata=metadata
            )

        except AuthFailure:
            raise
        except jwt.ExpiredSignatureError as e:
            raise AuthFailure("token_expired") from e
        except jwt.InvalidIssuerError as e:
            raise AuthFailure("issuer_mismatch") from e
        except requests.RequestException as e:
            raise AuthFailure("signing_keys_unavailable") from e
        except jwt.InvalidTokenError as e:
            logger.warning(f"Authentication Failure: Invalid token ({str(e)})")
            raise ValueError(f"Invalid token: {str(e)}")
        except Exception as e:
            logger.error(f"Authentication Failure: Unexpected error verifying token ({str(e)})")
            raise ValueError("Token verification failed")
