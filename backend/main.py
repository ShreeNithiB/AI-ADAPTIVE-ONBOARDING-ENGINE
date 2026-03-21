from fastapi import FastAPI, UploadFile, File, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import uvicorn
import os
from dotenv import load_dotenv

from models import OnboardingResponse
from agents.resume_analyzer import analyze_resume
from agents.jd_analyzer import analyze_jd
from agents.skill_intelligence import normalize_skills
from agents.gap_analyzer import analyze_gap
from agents.insight_engine import generate_insights
from agents.adaptive_learning import generate_roadmap
from agents.reasoning import explain_recommendations
from agents.gamification import generate_gamification

from dotenv import dotenv_values

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
ENV_PATH = os.path.join(BASE_DIR, ".env")

app = FastAPI(title="Sorting Hat Analytics Engine")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/analyze", response_model=OnboardingResponse)
async def analyze_onboarding(
    resume: UploadFile = File(...),
    jd: str = Form(...)
):
    api_key = None
    env_file_path = os.path.join(os.path.dirname(os.path.abspath(__file__)), ".env")
    if os.path.exists(env_file_path):
        with open(env_file_path, "r", encoding="utf-8") as f:
            for line in f:
                if line.startswith("OPENAI_API_KEY="):
                    api_key = line.split("=", 1)[1].strip().strip('"').strip("'")
                    break
                    
    if not api_key or "put_your_key_here" in api_key:
        raise HTTPException(status_code=401, detail=f"Developer Error: OPENAI_API_KEY is extremely missing! Looked in {env_file_path}")

    resume_bytes = await resume.read()
    
    try:
        user_skills_raw = analyze_resume(resume_bytes, api_key)
        required_skills_raw = analyze_jd(jd, api_key)
        
        required_skills = normalize_skills(required_skills_raw)
        for s in user_skills_raw:
            norm = normalize_skills([s["skill"]])
            if norm: s["skill"] = norm[0]
                
        gap = analyze_gap(user_skills_raw, required_skills)
        insights = generate_insights(gap, required_skills, api_key)
        roadmap = generate_roadmap(gap["missing"], user_skills_raw)
        reasoning = explain_recommendations(roadmap, gap, api_key)
        
        if len(reasoning) != len(roadmap):
            reasoning = [f"Master {s} to advance!" for s in roadmap]
        
        missions, progress = generate_gamification(roadmap, user_skills_raw)
        
        return {
            "profile_insight": insights["profile_insight"],
            "market_insight": insights["market_insight"],
            "readiness": insights["readiness"],
            "skills": user_skills_raw,
            "gap": gap,
            "roadmap": roadmap,
            "missions": missions,
            "progress": progress,
            "reasoning": reasoning
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"OpenAI Analysis Failed: {str(e)}")

if __name__ == "__main__":
    uvicorn.run("main:app", host="127.0.0.1", port=8000, reload=True)
