def analyze_gap(resume_skills_dict: list, jd_skills: list) -> dict:
    resume_skill_names = [s['skill'].lower() for s in resume_skills_dict]
    missing = []
    
    for req_skill in jd_skills:
        if req_skill.lower() not in resume_skill_names:
            missing.append(req_skill)
            
    severity = "Low"
    if len(missing) > 3: severity = "High"
    elif len(missing) > 1: severity = "Medium"
    
    return {
        "missing_skills": missing,
        "severity": severity
    }
