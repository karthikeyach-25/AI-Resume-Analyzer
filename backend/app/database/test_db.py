from app.database.connection import resume_collection


data = {
    "name": "Karthikeya",
    "project": "AI Resume Analyzer"
}


result = resume_collection.insert_one(data)


print("Inserted ID:", result.inserted_id)