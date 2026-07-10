from fastapi import APIRouter

from app.database.connection import user_collection
from fastapi import Depends, HTTPException
from app.auth.password import (
    hash_password,
    verify_password
)

from app.auth.jwt_handler import create_token
from fastapi.security import OAuth2PasswordRequestForm


router = APIRouter()



@router.post("/register")
def register(
    username: str,
    password: str
):

    existing_user = user_collection.find_one(
        {
            "username": username
        }
    )


    if existing_user:

        return {
            "message": "User already exists"
        }



    hashed_password = hash_password(
        password
    )


    user_collection.insert_one(
        {
            "username": username,
            "password": hashed_password
        }
    )


    return {
        "message": "Registration successful"
    }




@router.post("/login")
def login(
    form_data: OAuth2PasswordRequestForm = Depends()
):

    username = form_data.username
    password = form_data.password


    # find user from database

    user = user_collection.find_one(
        {
            "username": username
        }
    )


    if not user:

        raise HTTPException(
            status_code=401,
            detail="Invalid username or password"
        )


    if not verify_password(
        password,
        user["password"]
    ):

        raise HTTPException(
            status_code=401,
            detail="Invalid username or password"
        )


    token = create_token(
        {
            "sub": username
        }
    )


    return {

        "access_token": token,

        "token_type": "bearer"

    }