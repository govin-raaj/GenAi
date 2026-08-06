from fastapi import APIRouter, Response, Cookie, Depends

from app.controllers.auth_controller import (
    register_user_controller,
    login_user_controller,
    logout_user_controller,
    get_me_controller,
)

from app.middlewares.auth_middleware import auth_user
from app.models.user import RegisterUser, LoginUser

router = APIRouter()


@router.post("/register")
def register(
    user: RegisterUser,
    response: Response,
):
    """
    Register a new user.
    """
    return register_user_controller(user, response)


@router.post("/login")
def login(
    user: LoginUser,
    response: Response,
):
    """
    Login user with email and password.
    """
    return login_user_controller(user, response)


@router.get("/logout")
def logout(
    response: Response,
    token: str | None = Cookie(default=None),
):
    """
    Logout user and blacklist JWT.
    """
    return logout_user_controller(token, response)


@router.get("/get-me")
def get_me(
    current_user=Depends(auth_user),
):
    """
    Get current logged in user.
    """
    return get_me_controller(current_user)