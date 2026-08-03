from typing import List, Optional
from pydantic import BaseModel, Field

class TechnicalQuestion(BaseModel):
    question: str
    intention: str
    answer: str

class BehavioralQuestion(BaseModel):
    question: str
    intention: str
    answer: str

class SkillGap(BaseModel):
    skill: str
    severity: str

class PreparationPlanItem(BaseModel):
    day: int
    focus: str
    tasks: List[str]

class InterviewReportCreate(BaseModel):
    selfDescription: str
    jobDescription: str

class InterviewReportOut(BaseModel):
    id: Optional[str] = None
    jobDescription: str
    resume: Optional[str] = None
    selfDescription: Optional[str] = None
    matchScore: Optional[float] = None
    technicalQuestions: Optional[List[TechnicalQuestion]] = None
    behavioralQuestions: Optional[List[BehavioralQuestion]] = None
    skillGaps: Optional[List[SkillGap]] = None
    preparationPlan: Optional[List[PreparationPlanItem]] = None
    user: Optional[str] = None
    title: Optional[str] = None
