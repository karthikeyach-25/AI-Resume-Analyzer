from fastapi import APIRouter

from app.services.matcher import calculate_similarity
from app.services.skill_gap import find_skill_gap
from app.services.database_service import save_analysis


router = APIRouter()


@router.post("/match")
def match_resume(
    resume_text: str,
    job_description: str
):

    score = calculate_similarity(
        resume_text,
        job_description
    )

    skill_gap = find_skill_gap(
        resume_text,
        job_description
    )

    result = {
        "match_percentage": score,
        **skill_gap
    }


    # Save only in database
    save_analysis(result)


    print(result)
    return result