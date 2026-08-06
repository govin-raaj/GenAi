import os

from dotenv import load_dotenv
from fastapi import Cookie, HTTPException
from jose import JWTError, jwt

from app.configs import database

load_dotenv()

JWT_SECRET = os.getenv("JWT_SECRET")
ALGORITHM = "HS256"


def auth_user(token: str | None = Cookie(default=None)):
    """
    Authenticate the user using the JWT stored in cookies.
    """

    # Check if token exists
    if token is None:
        raise HTTPException(
            status_code=401,
            detail="Token not provided."
        )

    # Check whether token is blacklisted
    blacklisted = database.blacklist_collection.find_one({
        "token": token
    })

    if blacklisted:
        raise HTTPException(
            status_code=401,
            detail="Token is invalid."
        )

    # Verify JWT
    try:
        payload = jwt.decode(
            token,
            JWT_SECRET,
            algorithms=[ALGORITHM]
        )

        return payload

    except JWTError:
        raise HTTPException(
            status_code=401,
            detail="Invalid token."
        )