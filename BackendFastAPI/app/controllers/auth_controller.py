import os
from datetime import datetime, timedelta
from bson import ObjectId
from dotenv import load_dotenv
from fastapi import HTTPException, Response
from jose import jwt
from passlib.context import CryptContext
from app.configs import database

load_dotenv()

JWT_SECRET = os.getenv("JWT_SECRET")
ALGORITHM = "HS256"

pwd_context = CryptContext(
    schemes=["bcrypt"],
    deprecated="auto"
)


def register_user_controller(user, response: Response):
    """
    Register a new user.
    """

    existing_user = database.users_collection.find_one({
        "$or": [
            {"username": user.username},
            {"email": user.email}
        ]
    })

    if existing_user:
        raise HTTPException(
            status_code=400,
            detail="Account already exists with this email address or username"
        )

    hashed_password = pwd_context.hash(user.password)

    result = database.users_collection.insert_one({
        "username": user.username,
        "email": user.email,
        "password": hashed_password
    })

    token = jwt.encode(
        {
            "id": str(result.inserted_id),
            "username": user.username,
            "exp": datetime.utcnow() + timedelta(days=1)
        },
        JWT_SECRET,
        algorithm=ALGORITHM
    )

    response.set_cookie(
        key="token",
        value=token,
        httponly=True,
        samesite="none",
        secure=True
    )

    return {
        "message": "User registered successfully",
        "user": {
            "id": str(result.inserted_id),
            "username": user.username,
            "email": user.email
        }
    }


def login_user_controller(user, response: Response):
    """
    Login user.
    """

    existing_user = database.users_collection.find_one({
        "email": user.email
    })
    print("Password mismatch")
    if not existing_user:
        raise HTTPException(
            status_code=400,
            detail="Invalid email or password"
        )
    
    print("Password mismatch----------------")
    if not pwd_context.verify(
        user.password,
        existing_user["password"]
    ):
        raise HTTPException(
            status_code=400,
            detail="Invalid email or password"
        )

    token = jwt.encode(
        {
            "id": str(existing_user["_id"]),
            "username": existing_user["username"],
            "exp": datetime.now() + timedelta(days=1)
        },
        JWT_SECRET,
        algorithm=ALGORITHM
    )

    response.set_cookie(
        key="token",
        value=token,
        httponly=True,
        samesite="none",
        secure=True
    )

    return {
        "message": "User logged in successfully.",
        "user": {
            "id": str(existing_user["_id"]),
            "username": existing_user["username"],
            "email": existing_user["email"]
        }
    }


def logout_user_controller(
    token: str | None,
    response: Response
):
    """
    Logout user.
    """

    if token:
        database.blacklist_collection.insert_one({
            "token": token,
            "createdAt": datetime.now()
        })

    response.delete_cookie("token")

    return {
        "message": "User logged out successfully"
    }


def get_me_controller(current_user):
    """
    Get logged in user.
    """

    user = database.users_collection.find_one({
        "_id": ObjectId(current_user["id"])
    })

    if not user:
        raise HTTPException(
            status_code=404,
            detail="User not found"
        )

    return {
        "message": "User details fetched successfully",
        "user": {
            "id": str(user["_id"]),
            "username": user["username"],
            "email": user["email"]
        }
    }