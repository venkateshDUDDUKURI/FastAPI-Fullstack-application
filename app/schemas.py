from typing import Optional

from pydantic import BaseModel, ConfigDict, Field


class StudentCreate(BaseModel):
    name: str = Field(min_length=2, max_length=100)
    age: int = Field(ge=1, le=120)


class StudentUpdate(BaseModel):
    name: Optional[str] = Field(default=None, min_length=2, max_length=100)
    age: Optional[int] = Field(default=None, ge=1, le=120)


class StudentResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    name: str
    age: int


class StudentListResponse(BaseModel):
    logged_in_user: str
    students: list[StudentResponse]


class StudentActionResponse(BaseModel):
    message: str
    logged_in_user: str
    student: StudentResponse


class MessageResponse(BaseModel):
    message: str
    logged_in_user: Optional[str] = None


class UserCreate(BaseModel):
    username: str = Field(min_length=3, max_length=100)
    email: str = Field(min_length=5, max_length=100)
    password: str = Field(min_length=4, max_length=128)


class UserLogin(BaseModel):
    email: str = Field(min_length=5, max_length=100)
    password: str = Field(min_length=4, max_length=128)


class UserResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    username: str
    email: str


class Token(BaseModel):
    access_token: str
    token_type: str


class AuthResponse(Token):
    user: UserResponse
