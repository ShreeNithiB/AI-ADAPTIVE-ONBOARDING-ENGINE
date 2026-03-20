from pydantic import BaseModel
from typing import List

class Skill(BaseModel):
    skill: str
    confidence: float
    level: str

class GapAnalysis(BaseModel):
    missing_skills: List[str]
    severity: str

class LearningPathStep(BaseModel):
    step: int
    skill: str
    reasoning: str
    estimated_difficulty: float

class AnalysisResponse(BaseModel):
    extracted_resume_skills: List[Skill]
    extracted_jd_skills: List[str]
    skill_gaps: GapAnalysis
    learning_pathway: List[LearningPathStep]
