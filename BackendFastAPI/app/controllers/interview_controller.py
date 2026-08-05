import io
from fastapi import HTTPException, Request
from pypdf import PdfReader
from app.configs.database import get_db
from app.middlewares.auth import get_current_user
from app.services.ai_service import generate_interview_report
from bson import ObjectId


def serialize_report(report: dict) -> dict:
    if not report:
        return report
    report["id"] = str(report.get("_id"))
    report.pop("_id", None)
    if isinstance(report.get("user"), ObjectId):
        report["user"] = str(report["user"])
    return report


async def generate_interview_report_controller(request: Request, self_description: str, job_description: str, resume_file):
    user = get_current_user(request)

    if not job_description or not job_description.strip():
        raise HTTPException(status_code=400, detail="Job description is required.")
    if not self_description or not self_description.strip():
        raise HTTPException(status_code=400, detail="Self description is required.")

    filename = (resume_file.filename or "").lower()
    if not filename.endswith(".pdf"):
        raise HTTPException(status_code=400, detail="Only PDF resume files are supported.")

    pdf_bytes = await resume_file.read()
    if not pdf_bytes:
        raise HTTPException(status_code=400, detail="Resume file is empty or invalid.")

    try:
        reader = PdfReader(io.BytesIO(pdf_bytes))
        resume_text = "\n".join(page.extract_text() or "" for page in reader.pages)
    except Exception:
        raise HTTPException(status_code=400, detail="Failed to parse the uploaded PDF resume. Please upload a valid PDF file.")

    try:
        ai_result = await generate_interview_report(resume_text, self_description, job_description)
    except Exception as exc:
        raise HTTPException(status_code=500, detail=f"Interview generation failed: {exc}")

    report = {
        "user": user["_id"],
        "resume": resume_text,
        "selfDescription": self_description,
        "jobDescription": job_description,
        **ai_result,
    }

    result = get_db()["interviewreports"].insert_one(report)
    report["id"] = str(result.inserted_id)
    return {"message": "Interview report generated successfully.", "interviewReport": serialize_report(report)}


def get_interview_report_controller(request: Request, interview_id: str):
    user = get_current_user(request)
    report = get_db()["interviewreports"].find_one({"_id": ObjectId(interview_id), "user": user["_id"]})
    if not report:
        raise HTTPException(status_code=404, detail="Interview report not found.")
    return {"message": "Interview report fetched successfully.", "interviewReport": serialize_report(report)}


def get_all_interview_reports_controller(request: Request):
    user = get_current_user(request)
    reports = list(get_db()["interviewreports"].find({"user": user["_id"]}).sort("createdAt", -1))
    return {"message": "Interview reports fetched successfully.", "interviewReports": [serialize_report(item) for item in reports]}
