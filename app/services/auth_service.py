from sqlalchemy.orm import Session

from app.core.security import (
    create_access_token,
    hash_password,
    verify_password,
)
from app.models.user import User
from app.repositories.user_repository import UserRepository


class AuthService:

    def __init__(
        self,
        repository: UserRepository,
    ):
        self.repository = repository

    def register(
        self,
        db: Session,
        name: str,
        email: str,
        password: str,
        role: str,
    ) -> User:

        existing = self.repository.get_by_email(
            db,
            email,
        )

        if existing:
            raise ValueError(
                "User with this email already exists"
            )

        role = role.upper()

        if role not in {
            "DEVELOPER",
            "AUTHORITY",
        }:
            role = "DEVELOPER"

        user = User(
            name=name,
            email=email,
            password_hash=hash_password(password),
            role=role,
        )

        return self.repository.create(
            db,
            user,
        )

    def login(
        self,
        db: Session,
        email: str,
        password: str,
    ) -> tuple[User, str]:

        user = self.repository.get_by_email(
            db,
            email,
        )

        if user is None:
            raise ValueError(
                "Invalid email or password"
            )

        if not verify_password(
            password,
            user.password_hash,
        ):
            raise ValueError(
                "Invalid email or password"
            )

        token = create_access_token(
            user.id,
            user.role,
        )

        return user, token