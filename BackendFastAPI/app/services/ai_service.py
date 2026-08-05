import os

from dotenv import load_dotenv
from langchain_core.prompts import ChatPromptTemplate
from langchain_groq import ChatGroq

from models.interview import InterviewReport

load_dotenv()

llm = ChatGroq(
    model=os.getenv("GROQ_MODEL", "llama-3.3-70b-versatile"),
    api_key=os.getenv("GROQ_API_KEY"),
    temperature=0,
)

structured_llm = llm.with_structured_output(InterviewReport)

prompt = ChatPromptTemplate.from_messages(
    [
        (
            "system",
            """
You are an expert technical recruiter.

Your job is to compare a candidate's resume with a job description.

Return ONLY the structured response requested.
Do not include markdown.
Do not include explanations.
Do not wrap the response inside code blocks.
""",
        ),
        (
            "human",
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


def generate_interview_report(
    resume: str,
    self_description: str,
    job_description: str,
):
    """
    Generate interview report using LangChain + Groq.
    """

    chain = prompt | structured_llm

    response = chain.invoke(
        {
            "resume": resume,
            "self_description": self_description,
            "job_description": job_description,
        }
    )

    return response.model_dump()