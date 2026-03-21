import pdfplumber
import io
from openai import OpenAI
from pydantic import BaseModel

class Skill(BaseModel):
    skill: str
    level: str
    confidence: float

class ResumeExtraction(BaseModel):
    skills: list[Skill]

def analyze_resume(pdf_bytes: bytes, api_key: str) -> list:
    text = ""
    try:
        with pdfplumber.open(io.BytesIO(pdf_bytes)) as pdf:
            for page in pdf.pages:
                page_text = page.extract_text()
                if page_text: text += page_text + "\n"
    except Exception:
        return []

    if not api_key: return []
        
    client = OpenAI(api_key=api_key)
    response = client.beta.chat.completions.parse(
        model="gpt-4o-mini",
        messages=[
            {"role": "system", "content": "Extract all technical skills, frameworks, engineering domains, and tools (like PLC, SCADA, IoT, Sensors, Control Systems, AutoCAD) from the resume. Return proficiency (Beginner, Intermediate, Advanced, Expert) and confidence (0.0-1.0)."},
            {"role": "user", "content": text}
        ],
        response_format=ResumeExtraction,
    )
    
    data = response.choices[0].message.parsed
    return [{"skill": s.skill, "level": s.level, "confidence": s.confidence} for s in data.skills]
