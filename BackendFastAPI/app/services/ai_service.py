import os
import json
from typing import Dict, Any
from groq import Groq
from pydantic import BaseModel

client = None


def get_client():
    global client
    if client is None:
        api_key = os.getenv("GROQ_API_KEY")
        if not api_key:
            raise RuntimeError("GROQ_API_KEY is not set")
        client = Groq(api_key=api_key)
    return client

class InterviewReportSchema(BaseModel):
    matchScore: int
    technicalQuestions: list[dict]
    behavioralQuestions: list[dict]
    skillGaps: list[dict]
    preparationPlan: list[dict]
    title: str

async def generate_interview_report(resume: str, self_description: str, job_description: str) -> Dict[str, Any]:
    prompt = f"""
You are an expert technical recruiter.
Analyze the resume against the job description.
Return ONLY valid JSON.

Resume:
{resume}

Self Description:
{self_description}

Job Description:
{job_description}
"""

    response = get_client().chat.completions.create(
        model=os.getenv("GROQ_MODEL", "llama-3.3-70b-versatile"),
        messages=[
            {"role": "system", "content": "You are an expert technical recruiter. Return only valid JSON and nothing else."},
            {"role": "user", "content": prompt},
        ],
        temperature=0,
        response_format={"type": "json_object"},
    )

    content = response.choices[0].message.content.strip()
    try:
        data = json.loads(content)
    except json.JSONDecodeError as exc:
        raise RuntimeError(f"AI returned invalid JSON: {exc}") from exc
    return data
