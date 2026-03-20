# Simulated extraction
KNOWN_SKILLS = ["Python", "JavaScript", "React", "Next.js", "Docker", "FastAPI", "AWS", "SQL", "Machine Learning"]

def extract_skills(text: str) -> list:
    extracted = []
    text_lower = text.lower()
    for skill in KNOWN_SKILLS:
        if skill.lower() in text_lower:
            extracted.append({
                "skill": skill,
                "confidence": 0.9,
                "level": "Intermediate"
            })
    return extracted

def extract_jd_skills(text: str) -> list:
    extracted = []
    text_lower = text.lower()
    for skill in KNOWN_SKILLS:
        if skill.lower() in text_lower:
            extracted.append(skill)
    return extracted
