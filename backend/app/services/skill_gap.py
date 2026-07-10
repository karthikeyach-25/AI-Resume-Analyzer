from app.services.skill_extractor import extract_skills


def find_skill_gap(
    resume_text,
    job_description
):

    resume_skills = extract_skills(
        resume_text
    )


    job_skills = extract_skills(
        job_description
    )


    missing_skills = []


    for skill in job_skills:

        if skill not in resume_skills:

            missing_skills.append(skill)


    suggestions = []


    for skill in missing_skills:

        suggestions.append(
            f"Learn or add projects related to {skill}"
        )


    return {

        "existing_skills": resume_skills,

        "missing_skills": missing_skills,

        "suggestions": suggestions

    }