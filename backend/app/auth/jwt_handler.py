from jose import jwt


SECRET_KEY = "your_secret_key"

ALGORITHM = "HS256"



def create_token(data):

    return jwt.encode(
        data,
        SECRET_KEY,
        algorithm=ALGORITHM
    )



def decode_token(token):

    try:

        payload = jwt.decode(
            token,
            SECRET_KEY,
            algorithms=[ALGORITHM]
        )


        return payload.get("sub")


    except:

        return None