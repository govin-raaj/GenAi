from fastapi import (
    APIRouter,
    Depends,
    UploadFile,
    File,
    Form,
)

from app.controllers.interview_controller import (
    generate_interview_report_controller,
    get_interview_report_by_id_controller,
    get_all_interview_reports_controller,
)

from app.middlewares.auth_middleware import auth_user

router = APIRouter()


@router.post("/")
async def generate_interview_report(
    jobDescription: str = Form(...),
    selfDescription: str = Form(...),
    resume: UploadFile = File(...),
    current_user=Depends(auth_user),
):
    """
    Generate interview report.
    """

    return await generate_interview_report_controller(
        job_description=jobDescription,
        self_description=selfDescription,
        resume=resume,
        current_user=current_user,
    )


@router.get("/report/{interview_id}")
def get_interview_report(
    interview_id: str,
    current_user=Depends(auth_user),
):
    """
    Get interview report by ID.
    """

    return get_interview_report_by_id_controller(
        interview_id=interview_id,
        current_user=current_user,
    )


@router.get("/")
def get_all_interview_reports(
    current_user=Depends(auth_user),
):
    """
    Get all interview reports of the logged-in user.
    """

    return get_all_interview_reports_controller(
        current_user=current_user,
    )