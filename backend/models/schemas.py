from pydantic import BaseModel, Field
from typing import List, Dict, Optional, Any

class Skill(BaseModel):
    skill: str
    confidence: float
    level: str

class GapAnalysis(BaseModel):
    missing_skills: List[str]
    severity: str

class ReasoningContext(BaseModel):
    missing: bool
    required_in_jd: bool
    dependency: List[str]
    priority: float
    learning_impact: str

class Resources(BaseModel):
    youtube: str
    documentation: str
    practice: str
    
class MiniProject(BaseModel):
    project: str
    difficulty: str

class LearningPathStep(BaseModel):
    step: int
    skill: str
    level: str
    estimated_hours: int
    optimized_hours: int
    fast_track: bool
    learning_objectives: List[str]
    resources: Resources
    project: Optional[MiniProject] = None
    checkpoint: Optional[List[str]] = None
    reasoning: ReasoningContext
    
class AdaptiveRoadmap(BaseModel):
    total_time: str
    optimized_time: str
    time_saved: str
    readiness_score: int
    user_skill_profile: List[Skill]
    learning_path: List[LearningPathStep]

class AnalysisResponse(BaseModel):
    extracted_resume_skills: List[Skill]
    extracted_jd_skills: List[str]
    skill_gaps: GapAnalysis
    adaptive_roadmap: AdaptiveRoadmap
