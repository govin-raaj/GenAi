import os
from typing import Optional
from fastapi import HTTPException, Request
import jwt
from app.configs.database import get_db
from bson import ObjectId


def get_current_user(request: Request):
    token = request.cookies.get("token")
    if not token:
        raise HTTPException(status_code=401, detail="Token not provided.")

    blacklist_collection = get_db()["blacklists"]
    if blacklist_collection.find_one({"token": token}):
        raise HTTPException(status_code=401, detail="Token is invalid")

    try:
        payload = jwt.decode(token, os.getenv("JWT_SECRET"), algorithms=["HS256"])
    except jwt.PyJWTError:
        raise HTTPException(status_code=401, detail="Invalid token.")

    user_id = payload.get("id")
    if not user_id:
        raise HTTPException(status_code=401, detail="Invalid token.")

    user_collection = get_db()["users"]
    user = user_collection.find_one({"_id": ObjectId(user_id)})
    if not user:
        raise HTTPException(status_code=401, detail="User not found")

    return user
