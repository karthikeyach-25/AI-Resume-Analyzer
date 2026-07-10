from pymongo import MongoClient


client = MongoClient(
    "mongodb://localhost:27017/"
)


db = client["AI_Resume_Analyzer"]


resume_collection = db["resume_analysis"]


user_collection = db["users"]