import os
import json
import networkx as nx

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
GRAPH_PATH = os.path.join(BASE_DIR, '../sample_graph.json')

with open(GRAPH_PATH, 'r') as f:
    SKILL_GRAPH = json.load(f)

MODULE_DB = {
    "JavaScript": {"base_diff": 4.0, "hours": 20, "level": "Adaptive", "objs": ["ES6 Syntax", "DOM Manipulation", "Async/Await"], "res": {"youtube": "https://youtu.be/W6NZfCO5SIk", "documentation": "https://developer.mozilla.org/en-US/docs/Web/JavaScript", "practice": "https://javascript30.com/"}},
    "Python": {"base_diff": 3.0, "hours": 15, "level": "Beginner", "objs": ["Data Types", "OOP", "Decorators"], "res": {"youtube": "https://youtu.be/_uQrJ0TkZlc", "documentation": "https://docs.python.org/3/tutorial/", "practice": "https://leetcode.com/"}},
    "SQL": {"base_diff": 3.0, "hours": 10, "level": "Beginner", "objs": ["Joins", "Aggregations", "Indexing"], "res": {"youtube": "https://youtu.be/HXV3zeQKqGY", "documentation": "https://www.postgresql.org/docs/", "practice": "https://sqlbolt.com/"}},
    "React": {"base_diff": 5.0, "hours": 25, "level": "Adaptive", "objs": ["React Components", "State & Props", "Hooks"], "res": {"youtube": "https://youtu.be/bMknfKXIFA8", "documentation": "https://react.dev/learn", "practice": "https://react.dev/learn/tutorial-tic-tac-toe"}},
    "Next.js": {"base_diff": 6.0, "hours": 20, "level": "Advanced", "objs": ["Server Components", "Routing", "Data Fetching"], "res": {"youtube": "https://youtu.be/ZjAqacIC_3c", "documentation": "https://nextjs.org/docs", "practice": "https://nextjs.org/learn"}},
    "FastAPI": {"base_diff": 5.0, "hours": 15, "level": "Intermediate", "objs": ["Path Parameters", "Pydantic Models", "Dependency Injection"], "res": {"youtube": "https://youtu.be/0sOvCWFmrtA", "documentation": "https://fastapi.tiangolo.com/", "practice": "https://fastapi.tiangolo.com/tutorial/"}},
    "Machine Learning": {"base_diff": 8.0, "hours": 40, "level": "Advanced", "objs": ["Supervised Learning", "Regression", "Model Evaluation"], "res": {"youtube": "https://youtu.be/GwIo3gDZCVQ", "documentation": "https://scikit-learn.org/stable/", "practice": "https://www.kaggle.com/"}},
    "AWS": {"base_diff": 7.0, "hours": 30, "level": "Advanced", "objs": ["EC2 & S3", "IAM", "VPC"], "res": {"youtube": "https://youtu.be/3hLmDS179YE", "documentation": "https://docs.aws.amazon.com/", "practice": "https://aws.amazon.com/training/"}},
    "Docker": {"base_diff": 5.0, "hours": 12, "level": "Intermediate", "objs": ["Images & Containers", "Dockerfiles", "Docker Compose"], "res": {"youtube": "https://youtu.be/pTFZFxd4hOI", "documentation": "https://docs.docker.com/", "practice": "https://labs.play-with-docker.com/"}}
}

def generate_learning_path(missing_skills: list, user_skills: list, jd_skills: list) -> dict:
    G = nx.DiGraph()
    for node, deps in SKILL_GRAPH.items():
        G.add_node(node)
        for d in deps:
            G.add_edge(d, node)
            
    # Step 1: User Skill Profiling
    user_skill_profile = []
    user_conf = {}
    for s in user_skills:
        skill_name = s['skill']
        conf = s.get('confidence', 0.5)
        lvl = "Strong" if conf >= 0.7 else ("Moderate" if conf >= 0.4 else "Weak")
        user_skill_profile.append({"skill": skill_name, "confidence": conf, "level": lvl})
        user_conf[skill_name.lower()] = conf
        
    known_skills = set(user_conf.keys())
    
    needed_skills = set()
    for ms in missing_skills:
        if ms in G.nodes:
            needed_skills.update(nx.ancestors(G, ms))
            needed_skills.add(ms)
        else:
            needed_skills.add(ms)
            
    to_learn = {ns for ns in needed_skills if ns.lower() not in known_skills}
    
    try:
        topo_order = list(nx.topological_sort(G))
    except nx.NetworkXUnfeasible:
        topo_order = list(G.nodes)
        
    for ms in missing_skills:
        if ms not in topo_order:
            topo_order.append(ms)
            
    path = []
    step_num = 1
    
    total_raw_hours = 0
    total_opt_hours = 0
    
    for node in topo_order:
        if node in to_learn:
            deps = list(G.predecessors(node)) if node in G.nodes else []
            has_deps = any(d.lower() in known_skills for d in deps) if deps else False
            # Or if they have high confidence in an adjacent skill
            
            module = MODULE_DB.get(node, {
                "base_diff": 5.0, "hours": 10, "level": "Adaptive", 
                "objs": ["Fundamentals", "Best Practices", "Advanced API"],
                "res": {"youtube": "https://youtube.com", "documentation": "https://devdocs.io", "practice": "https://github.com"}
            })
            
            est_hours = module["hours"]
            base_diff = module["base_diff"]
            # weight = base_difficulty * (1 - user_skill_confidence)
            # If user has some minor knowledge but it's listed in missing_skills, use it
            conf = user_conf.get(node.lower(), 0.0)
            weight = base_diff * (1.0 - conf)
            
            opt_hours = est_hours
            fast_track = False
            if has_deps or conf > 0.2:
                opt_hours = int(est_hours * 0.6)
                fast_track = True
                
            priority = 0.9 if node in missing_skills else 0.6
            if has_deps:
                priority = min(1.0, priority + 0.1)
                
            learning_impact = "High" if (node in jd_skills and node in missing_skills) else "Moderate"
                  
            reasoning = {
                "missing": node in missing_skills,
                "required_in_jd": node in jd_skills,
                "dependency": deps,
                "priority": round(priority, 2),
                "learning_impact": learning_impact
            }
            
            step_data = {
                "step": step_num,
                "skill": node,
                "level": module["level"],
                "estimated_hours": est_hours,
                "optimized_hours": opt_hours,
                "fast_track": fast_track,
                "learning_objectives": module["objs"],
                "resources": module["res"],
                "reasoning": reasoning
            }
            
            # Step 6 & 7: Projects & Checkpoints
            if step_num % 2 == 0:
                step_data["project"] = {
                    "project": f"Build an integration app utilizing {node}",
                    "difficulty": "Intermediate"
                }
            if step_num % 3 == 0 or step_num == len(to_learn):
                step_data["checkpoint"] = [f"Explain the lifecycle of {node}", f"Analyze performance tradeoffs using {node}"]
                
            path.append(step_data)
            
            total_raw_hours += est_hours
            total_opt_hours += opt_hours
            step_num += 1
            
    if total_raw_hours > 0 and len(missing_skills) > 0:
        readiness_score = int((len(known_skills) / max(1, len(known_skills.union(to_learn)))) * 100)
    else:
        readiness_score = 100
        
    if readiness_score < 10 and len(missing_skills) > 0: 
        readiness_score = 15
        
    time_saved_pct = 0
    if total_raw_hours > 0:
        time_saved_pct = int(((total_raw_hours - total_opt_hours) / total_raw_hours) * 100)
    
    return {
        "total_time": f"{total_raw_hours} hrs",
        "optimized_time": f"{total_opt_hours} hrs",
        "time_saved": f"{time_saved_pct}%",
        "readiness_score": readiness_score,
        "user_skill_profile": user_skill_profile,
        "learning_path": path
    }
