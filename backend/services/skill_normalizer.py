SYNONYMS = {
    "js": "JavaScript",
    "reactjs": "React",
    "nextjs": "Next.js",
    "ml": "Machine Learning",
    "amazon web services": "AWS"
}

def normalize_skill(skill_name: str) -> str:
    lower_skill = skill_name.lower().strip()
    return SYNONYMS.get(lower_skill, skill_name)
