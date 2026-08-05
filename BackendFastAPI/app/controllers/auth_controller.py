import os
from fastapi import HTTPException, Request, Response
import bcrypt
import jwt
from app.configs.database import get_db
from app.middlewares.auth import get_current_user
from bson import ObjectId


def register_user(payload, response: Response):
    users = get_db()["users"]
    if users.find_one({"$or": [{"username": payload.username}, {"email": payload.email}]}):
        raise HTTPException(status_code=400, detail="Account already exists with this email address or username")

    hashed_password = bcrypt.hashpw(payload.password.encode("utf-8"), bcrypt.gensalt()).decode("utf-8")
    user_data = {"username": payload.username, "email": payload.email, "password": hashed_password}
    result = users.insert_one(user_data)
    user_id = str(result.inserted_id)

    token = jwt.encode({"id": user_id, "username": payload.username}, os.getenv("JWT_SECRET"), algorithm="HS256")
    response.set_cookie(
        key="token",
        value=token,
        httponly=True,
        samesite="none",
        secure=True,
        path="/",
    )
    return {"message": "User registered successfully", "user": {"id": user_id, "username": payload.username, "email": payload.email}}


def login_user(payload, response: Response):
    users = get_db()["users"]
    user = users.find_one({"email": payload.email})
    if not user:
        raise HTTPException(status_code=400, detail="Invalid email or password")

    if not bcrypt.checkpw(payload.password.encode("utf-8"), user["password"].encode("utf-8")):
        raise HTTPException(status_code=400, detail="Invalid email or password")

    token = jwt.encode({"id": str(user["_id"]), "username": user["username"]}, os.getenv("JWT_SECRET"), algorithm="HS256")
    response.set_cookie(
        key="token",
        value=token,
        httponly=True,
        samesite="none",
        secure=True,
        path="/",
    )
    return {"message": "User loggedIn successfully.", "user": {"id": str(user["_id"]), "username": user["username"], "email": user["email"]}}


def logout_user(request: Request, response: Response):
    token = request.cookies.get("token")
    if token:
        get_db()["blacklists"].insert_one({"token": token})
    response.delete_cookie("token", path="/")
    return {"message": "User logged out successfully"}


def get_me(request: Request):
    user_data = getattr(request.state, "user", None)
    if user_data is None:
        user_data = get_current_user(request)
    user = get_db()["users"].find_one({"_id": ObjectId(user_data["_id"])})
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    return {"message": "User details fetched successfully", "user": {"id": str(user["_id"]), "username": user["username"], "email": user["email"]}}
