import os

from dotenv import load_dotenv
from langchain_core.prompts import ChatPromptTemplate
from langchain_groq import ChatGroq

from pydantic import ValidationError

from app.models.interview_report import InterviewReport

load_dotenv()

prompt = ChatPromptTemplate.from_messages(
    [
        ("system",
            """
You are an expert technical recruiter.

Your job is to compare a candidate's resume with a job description.

Return ONLY the structured JSON response requested.
Do not include markdown.
Do not include explanations.
Do not wrap the response inside code blocks.
""",),
        ( "human",
            """
Resume:
{resume}

---------------------------------------------------

Self Description:
{self_description}

---------------------------------------------------

Job Description:
{job_description}

Generate:

1. Match Score (0-100)

2. Technical Questions
   - Question
   - Interviewer's intention
   - Ideal answer

3. Behavioral Questions
   - Question
   - Interviewer's intention
   - Ideal answer

4. Skill Gaps
   - Skill
   - Severity (low / medium / high)

5. 7-Day Preparation Plan

6. Job Title
""",
        ),
    ]
)

api_key = os.getenv("GROQ_API_KEY")

if not api_key:
    raise RuntimeError("GROQ_API_KEY is not configured.")

llm = ChatGroq(
    model=os.getenv("GROQ_MODEL", "openai/gpt-oss-120b"),
    api_key=api_key,
    temperature=0,
)

structured_llm = llm.with_structured_output(InterviewReport)

chain = prompt | structured_llm


async def generate_interview_report(
    resume: str,
    self_description: str,
    job_description: str,
):
    """
    Generate interview report using LangChain + Groq.
    """

    try:
        response = await chain.ainvoke(
            {
                "resume": resume,
                "self_description": self_description,
                "job_description": job_description,
            }
        )
    except Exception as exc:
        msg = str(exc)
        # Groq may return a BadRequestError when the model emits malformed
        # JSON for tool call arguments (e.g. stray quotes). Surface a
        # RuntimeError so controllers can return a 5xx and optionally retry.
        if "Failed to parse tool call arguments as JSON" in msg or "tool_use_failed" in msg:
            raise RuntimeError(
                "LLM produced malformed JSON for the structured tool call; "
                "please retry or adjust the prompt to strictly emit valid JSON."
            ) from exc
        raise

    # Enforce the structured schema defined by InterviewReport.
    # This ensures the LLM output conforms to the expected format
    # before returning it to the controllers/storage.
    try:
        validated = InterviewReport.model_validate(response.model_dump())
    except ValidationError as exc:
        # Surface a clear error so callers can return a 5xx or retry.
        raise RuntimeError(f"LLM returned invalid structured output: {exc}") from exc

    return validated.model_dump()
