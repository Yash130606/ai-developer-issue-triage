from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.database.dependencies import get_db
from app.repositories.user_repository import UserRepository
from app.schemas.auth import (
    AuthResponse,
    LoginRequest,
    RegisterRequest,
)
from app.services.auth_service import AuthService


router = APIRouter(
    prefix="/auth",
    tags=["Authentication"],
)


def get_auth_service() -> AuthService:
    return AuthService(
        UserRepository()
    )


@router.post(
    "/register",
    response_model=AuthResponse,
    status_code=status.HTTP_201_CREATED,
)
def register(
    data: RegisterRequest,
    db: Session = Depends(get_db),
):
    service = get_auth_service()

    try:
        user = service.register(
            db=db,
            name=data.name,
            email=data.email,
            password=data.password,
            role=data.role,
        )

        token = service.login(
            db,
            data.email,
            data.password,
        )[1]

        return AuthResponse(
            access_token=token,
            user_id=user.id,
            name=user.name,
            role=user.role,
        )

    except ValueError as exc:
        raise HTTPException(
            status_code=400,
            detail=str(exc),
        )


@router.post(
    "/login",
    response_model=AuthResponse,
)
def login(
    data: LoginRequest,
    db: Session = Depends(get_db),
):
    service = get_auth_service()

    try:
        user, token = service.login(
            db=db,
            email=data.email,
            password=data.password,
        )

        return AuthResponse(
            access_token=token,
            user_id=user.id,
            name=user.name,
            role=user.role,
        )

    except ValueError as exc:
        raise HTTPException(
            status_code=401,
            detail=str(exc),
        )