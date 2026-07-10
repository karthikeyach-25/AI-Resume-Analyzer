from fastapi import APIRouter, UploadFile, File, Form, Depends
import shutil
import os

from app.services.pdf_extractor import extract_text_from_pdf
from app.services.matcher import calculate_similarity
from app.services.skill_gap import find_skill_gap
from app.services.database_service import save_analysis
from app.auth.dependencies import get_current_user

from app.database.connection import resume_collection



router = APIRouter()



UPLOAD_FOLDER = "uploads"

os.makedirs(
    UPLOAD_FOLDER,
    exist_ok=True
)



@router.post("/analyze")
async def analyze_resume(
    file: UploadFile = File(...),
    job_description: str = Form(...),
    username: str = Depends(get_current_user)
):


    file_path = os.path.join(
        UPLOAD_FOLDER,
        file.filename
    )



    with open(file_path, "wb") as buffer:

        shutil.copyfileobj(
            file.file,
            buffer
        )



    resume_text = extract_text_from_pdf(
        file_path
    )



    score = calculate_similarity(
        resume_text,
        job_description
    )



    skill_gap = find_skill_gap(
        resume_text,
        job_description
    )



    result = {

    "filename": file.filename,

    "username": username,

    "match_percentage": score,

    **skill_gap

    }

    save_analysis(result)

    return result




@router.get("/history")
def get_history(
    username: str = Depends(get_current_user)
):


    data = list(

        resume_collection.find(

            {
                "username": username
            },

            {
                "_id":0
            }

        )

    )


    return data

@router.get("/dashboard")
def dashboard(
    username: str = Depends(get_current_user)
):


    data = list(

        resume_collection.find(
            {
                "username": username
            },
            {
                "_id":0
            }

        )

    )


    total_resumes = len(data)



    if total_resumes == 0:

        return {

            "total_resumes":0,

            "average_score":0,

            "best_score":0

        }



    scores = [

        item["match_percentage"]

        for item in data

    ]



    return {

    "total_resumes": total_resumes,

    "average_score":
    round(
        sum(scores)/len(scores),
        2
    ),

    "best_score":
    max(scores),

    "scores": scores

}