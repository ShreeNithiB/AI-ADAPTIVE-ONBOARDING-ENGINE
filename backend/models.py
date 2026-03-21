from pydantic import BaseModel
from typing import List, Dict, Any, Optional

class SkillLevel(BaseModel):
    skill: str
    level: str
    confidence: float

class GapAnalysis(BaseModel):
    missing: List[str]
    weak: List[str]
    strong: List[str]

class GamificationProgress(BaseModel):
    xp: int
    level: int
    completion: int

class Mission(BaseModel):
    skill: str
    xp_reward: int
    status: str

class OnboardingResponse(BaseModel):
    profile_insight: str
    market_insight: str
    readiness: int
    skills: List[SkillLevel]
    gap: GapAnalysis
    roadmap: List[str]
    missions: List[Mission]
    progress: GamificationProgress
    reasoning: List[str]
