from typing import List, Optional, Literal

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
    severity: Literal["low", "medium", "high"]


class PreparationPlan(BaseModel):
    day: int
    focus: str
    tasks: List[str]


class InterviewReport(BaseModel):
    matchScore: int = Field(
        ...,
        ge=0,
        le=100,
        description="A score between 0 and 100 indicating how well the candidate matches the job."
    )
    technicalQuestions: List[TechnicalQuestion]
    behavioralQuestions: List[BehavioralQuestion]
    skillGaps: List[SkillGap]
    preparationPlan: List[PreparationPlan]
    title: str