def analyze_gap(user_skills: list, required_skills: list) -> dict:
    """
    Compares user skills vs required skills.
    user_skills is a list of dicts with {"skill": "...", "level": "...", "confidence": ...}
    required_skills is a list of strings.
    """
    user_skill_names = [s["skill"] for s in user_skills]
    
    missing = []
    strong = []
    weak = []
    
    for req in required_skills:
        if req not in user_skill_names:
            missing.append(req)
        else:
            for s in user_skills:
                if s["skill"] == req:
                    if s["level"] in ["Advanced", "Expert", "Intermediate"]:
                        strong.append(req)
                    else:
                        weak.append(req)
                        
    return {
        "missing": missing,
        "weak": weak,
        "strong": strong
    }
