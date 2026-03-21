from fastapi import APIRouter, UploadFile, File, Form, HTTPException
from models.schemas import AnalysisResponse, Skill, GapAnalysis, LearningPathStep, AdaptiveRoadmap
from services.resume_parser import parse_pdf_resume
from services.jd_parser import parse_jd
from services.skill_extractor import extract_skills, extract_jd_skills
from services.skill_normalizer import normalize_skill
from services.gap_analyzer import analyze_gap
from services.adaptive_engine import generate_learning_path

router = APIRouter()

@router.post("/analyze", response_model=AnalysisResponse)
async def analyze_candidate(resume: UploadFile = File(...), jd_text: str = Form(...)):
    if not resume.filename.endswith('.pdf'):
        raise HTTPException(status_code=400, detail="Only PDF resumes supported.")
        
    file_bytes = await resume.read()
    resume_text = parse_pdf_resume(file_bytes)
    clean_jd = parse_jd(jd_text)
    
    raw_resume_skills = extract_skills(resume_text)
    raw_jd_skills = extract_jd_skills(clean_jd)
    
    resume_skills = []
    for s in raw_resume_skills:
        s['skill'] = normalize_skill(s['skill'])
        resume_skills.append(s)
        
    jd_skills = [normalize_skill(s) for s in raw_jd_skills]
    gap_data = analyze_gap(resume_skills, jd_skills)
    adaptive_data = generate_learning_path(gap_data["missing_skills"], resume_skills, jd_skills)
    
    return AnalysisResponse(
        extracted_resume_skills=[Skill(**s) for s in resume_skills],
        extracted_jd_skills=jd_skills,
        skill_gaps=GapAnalysis(**gap_data),
        adaptive_roadmap=AdaptiveRoadmap(**adaptive_data)
    )
