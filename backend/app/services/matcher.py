from sentence_transformers import SentenceTransformer
from sklearn.metrics.pairwise import cosine_similarity


# Load AI model

model = SentenceTransformer(
    "all-MiniLM-L6-v2"
)



def calculate_similarity(
    resume_text,
    job_description
):


    # Convert text into vectors

    embeddings = model.encode(
        [
            resume_text,
            job_description
        ]
    )


    # Calculate similarity

    similarity = cosine_similarity(
        [
            embeddings[0]
        ],
        [
            embeddings[1]
        ]
    )


    score = similarity[0][0]


    percentage = round(
        float(score) * 100,
        2
    )


    return percentage