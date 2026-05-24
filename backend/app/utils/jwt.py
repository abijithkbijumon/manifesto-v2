from fastapi import Request, HTTPException
import jwt
from app.core.config import settings


def verify_supabase_jwt(token: str) -> dict:
    # For production verify properly with JWKS; keep simple here
    try:
        payload = jwt.decode(token, settings.SUPABASE_KEY or "", algorithms=["HS256"], options={"verify_signature": False})
        return payload
    except Exception as exc:
        raise HTTPException(status_code=401, detail=str(exc))


async def get_current_user(request: Request):
    auth = request.headers.get("Authorization")
    if not auth:
        raise HTTPException(status_code=401, detail="Missing Authorization header")
    token = auth.split(" ")[1]
    return verify_supabase_jwt(token)
