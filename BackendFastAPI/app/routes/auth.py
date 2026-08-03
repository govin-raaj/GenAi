from typing import Dict
from fastapi import APIRouter, Request, Response
from app.controllers.auth_controller import register_user as register_user_controller
from app.controllers.auth_controller import login_user as login_user_controller
from app.controllers.auth_controller import logout_user as logout_user_controller
from app.controllers.auth_controller import get_me as get_me_controller
from app.middlewares.auth import get_current_user
from app.models.user import UserCreate, UserLogin

router = APIRouter()

@router.post("/register", response_model=Dict[str, object])
def register_user(payload: UserCreate, response: Response):
    return register_user_controller(payload, response)

@router.post("/login", response_model=Dict[str, object])
def login_user(payload: UserLogin, response: Response):
    return login_user_controller(payload, response)

@router.get("/logout")
def logout_user(request: Request, response: Response):
    return logout_user_controller(request, response)

@router.get("/get-me", response_model=Dict[str, object])
def get_me(request: Request):
    request.state.user = get_current_user(request)
    return get_me_controller(request)
