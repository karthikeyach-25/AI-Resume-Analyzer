from fastapi import APIRouter, UploadFile, File
import shutil
import os

from app.services.pdf_extractor import extract_text_from_pdf


router = APIRouter()


UPLOAD_FOLDER = "uploads"


@router.post("/upload")
async def upload_resume(
    file: UploadFile = File(...)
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


    text = extract_text_from_pdf(
        file_path
    )


    return {

        "filename": file.filename,

        "resume_text": text

    }