from pydantic import BaseModel, Field
from typing import Optional

class UserCreate(BaseModel):
    username: str
    email: str
    password: str

class UserOut(BaseModel):
    id: str
    username: str
    email: str

class UserLogin(BaseModel):
    email: str
    password: str

class UserDocument(BaseModel):
    id: Optional[str] = None
    username: str
    email: str
    password: str
