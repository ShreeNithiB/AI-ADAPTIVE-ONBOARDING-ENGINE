def generate_gamification(roadmap: list, user_skills: list) -> tuple:
    """
    Converts roadmap into an engagement system.
    Returns: (missions, progress)
    """
    missions = []
    total_xp = 0
    
    # Base xp for existing skills
    existing_skill_count = len(user_skills)
    total_xp += existing_skill_count * 50
    
    level = (total_xp // 100) + 1
    
    for i, skill in enumerate(roadmap):
        status = "unlocked" if i == 0 else "locked"
        xp_reward = 50 + (i * 10) # increase reward for later steps
        
        missions.append({
            "skill": skill,
            "xp_reward": xp_reward,
            "status": status
        })
        
    progress = {
        "xp": total_xp,
        "level": level,
        "completion": 0 if len(roadmap) > 0 else 100
    }
    
    return missions, progress
