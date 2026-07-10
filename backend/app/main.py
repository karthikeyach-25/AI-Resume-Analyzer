from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routes import resume, analysis, job
from app.routes import auth

app = FastAPI(
    title="AI Resume Analyzer"
)


# CORS Configuration
app.add_middleware(

    CORSMiddleware,

    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],

    allow_credentials=True,

    allow_methods=["*"],

    allow_headers=["*"],

)



app.include_router(
    resume.router,
    prefix="/resume",
    tags=["Resume"]
)


app.include_router(
    job.router,
    prefix="/job",
    tags=["Job Matching"]
)


app.include_router(
    analysis.router,
    prefix="/analysis",
    tags=["Analysis"]
)

app.include_router(
    auth.router,
    prefix="/auth",
    tags=["Authentication"]
)


@app.get("/")
def home():

    return {
        "message":"AI Resume Analyzer API Running"
    }