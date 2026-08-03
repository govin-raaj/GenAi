from fastapi import APIRouter, File, Form, Request, UploadFile
from app.controllers.interview_controller import (
    generate_interview_report_controller,
    get_interview_report_controller,
    get_all_interview_reports_controller,
)

router = APIRouter()

@router.post("/", response_model=dict)
async def generate_interview_report_route(
    request: Request,
    selfDescription: str = Form(...),
    jobDescription: str = Form(...),
    resume: UploadFile = File(...),
):
    return await generate_interview_report_controller(request, selfDescription, jobDescription, resume)

@router.get("/report/{interview_id}", response_model=dict)
def get_interview_report(request: Request, interview_id: str):
    return get_interview_report_controller(request, interview_id)

@router.get("/", response_model=dict)
def get_all_interview_reports(request: Request):
    return get_all_interview_reports_controller(request)
