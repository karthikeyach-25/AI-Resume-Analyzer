# List of important AI/Software skills

SKILLS_DATABASE = [

    "python",
    "java",
    "c++",
    "machine learning",
    "deep learning",
    "artificial intelligence",
    "data science",
    "nlp",
    "natural language processing",

    "tensorflow",
    "pytorch",
    "keras",

    "sql",
    "mysql",
    "mongodb",

    "react",
    "node",
    "fastapi",
    "django",

    "html",
    "css",
    "javascript",

    "aws",
    "docker",
    "git",

    "linux"

]


def extract_skills(text):

    text = text.lower()

    found_skills = []


    for skill in SKILLS_DATABASE:

        if skill in text:

            found_skills.append(skill)


    return found_skills