from fastapi import APIRouter, HTTPException, status
from pydantic import BaseModel

from app.config import ADMIN_USERNAME
from app.auth import verify_admin_password, create_access_token

router = APIRouter()


class AdminLoginRequest(BaseModel):
    username: str
    password: str


@router.post("/admin/login")
def admin_login(data: AdminLoginRequest):

    if not ADMIN_USERNAME:
        raise HTTPException(
            status_code=500,
            detail="Admin authentication is not configured"
        )

    if (
        data.username != ADMIN_USERNAME
        or not verify_admin_password(data.password)
    ):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid username or password"
        )

    access_token = create_access_token(data.username)

    return {
        "access_token": access_token,
        "token_type": "bearer"
    }