from app.database.connection import resume_collection
import copy



def save_analysis(data):

    data_copy = copy.deepcopy(data)

    result = resume_collection.insert_one(
        data_copy
    )

    return str(result.inserted_id)

def get_user_history(username):

    history = list(
        resume_collection.find(
            {
                "username": username
            }
        )
    )


    for item in history:

        item["_id"] = str(
            item["_id"]
        )


    return history