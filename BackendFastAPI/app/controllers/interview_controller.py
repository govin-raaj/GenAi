from io import BytesIO

from bson import ObjectId
from bson.errors import InvalidId
from fastapi import HTTPException, UploadFile
from pypdf import PdfReader

from app.configs import database
from app.services.ai_service import generate_interview_report


MAX_FILE_SIZE = 5 * 1024 * 1024  # 5 MB


async def generate_interview_report_controller(
    job_description: str,
    self_description: str,
    resume: UploadFile,
    current_user,
):
    """
    Generate interview report using resume, self description and job description.
    """

    if not job_description.strip():
        raise HTTPException(
            status_code=400,
            detail="Job description is required."
        )

    if not self_description.strip():
        raise HTTPException(
            status_code=400,
            detail="Self description is required."
        )

    if resume is None:
        raise HTTPException(
            status_code=400,
            detail="Resume file is required."
        )

    if resume.content_type != "application/pdf":
        raise HTTPException(
            status_code=400,
            detail="Only PDF files are allowed."
        )

    pdf_bytes = await resume.read()

    if len(pdf_bytes) > MAX_FILE_SIZE:
        raise HTTPException(
            status_code=400,
            detail="Resume must be smaller than 5 MB."
        )

    try:
        reader = PdfReader(BytesIO(pdf_bytes))

        resume_text = ""

        for page in reader.pages:
            text = page.extract_text()

            if text:
                resume_text += text + "\n"

    except Exception:
        raise HTTPException(
            status_code=400,
            detail="Invalid PDF file."
        )

    # Generate AI report
    try:
        ai_report = generate_interview_report(
            resume=resume_text,
            self_description=self_description,
            job_description=job_description,
        )
    except RuntimeError as exc:
        raise HTTPException(
            status_code=503,
            detail=str(exc),
        ) from exc

    document = {
        "user": current_user["id"],
        "resume": resume_text,
        "selfDescription": self_description,
        "jobDescription": job_description,
        **ai_report,
    }

    result = database.interview_collection.insert_one(document)

    document["_id"] = str(result.inserted_id)

    return {
        "message": "Interview report generated successfully.",
        "interviewReport": document,
    }


def get_interview_report_by_id_controller(
    interview_id: str,
    current_user,
):
    """
    Get interview report by id.
    """

    try:
        object_id = ObjectId(interview_id)

    except InvalidId:
        raise HTTPException(
            status_code=400,
            detail="Invalid interview id."
        )

    report = database.interview_collection.find_one({
        "_id": object_id,
        "user": current_user["id"],
    })

    if report is None:
        raise HTTPException(
            status_code=404,
            detail="Interview report not found."
        )

    report["_id"] = str(report["_id"])

    return {
        "message": "Interview report fetched successfully.",
        "interviewReport": report,
    }


def get_all_interview_reports_controller(current_user):
    """
    Get all interview reports of logged in user.
    """

    reports = list(
        database.interview_collection.find(
            {"user": current_user["id"]},
            {
                "resume": 0,
                "selfDescription": 0,
                "jobDescription": 0,
                "technicalQuestions": 0,
                "behavioralQuestions": 0,
                "skillGaps": 0,
                "preparationPlan": 0,
            },
        ).sort("createdAt", -1)
    )

    for report in reports:
        report["_id"] = str(report["_id"])

    return {
        "message": "Interview reports fetched successfully.",
        "interviewReports": reports,
    }