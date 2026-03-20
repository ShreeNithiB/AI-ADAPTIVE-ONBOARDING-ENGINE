import networkx as nx

SKILL_GRAPH = {
    "JavaScript": [],
    "Python": [],
    "SQL": [],
    "React": ["JavaScript"],
    "Next.js": ["React"],
    "FastAPI": ["Python"],
    "Machine Learning": ["Python", "SQL"],
    "AWS": [],
    "Docker": []
}

def generate_learning_path(missing_skills: list, user_skills: list) -> list:
    G = nx.DiGraph()
    for node, deps in SKILL_GRAPH.items():
        G.add_node(node)
        for d in deps:
            G.add_edge(d, node)
            
    user_skill_names = [s['skill'].lower() for s in user_skills]
    path = []
    step_num = 1
    
    needed_skills = set(missing_skills)
    for ms in missing_skills:
        if ms in G.nodes:
            ancestors = nx.ancestors(G, ms)
            needed_skills.update(ancestors)
            
    learned = set()
    for ns in list(needed_skills):
        if ns.lower() in user_skill_names:
            learned.add(ns)
            
    to_learn = needed_skills - learned
    
    try:
        topo_order = list(nx.topological_sort(G))
    except nx.NetworkXUnfeasible:
        topo_order = list(G.nodes)
        
    for node in topo_order:
        if node in to_learn:
            deps = list(G.predecessors(node))
            reasoning = f"Recommended {node} because it is missing"
            if deps:
                reasoning += f" and depends on {', '.join(deps)}."
            
            # Modifier: if they know dependencies, it's easier.
            weight = 0.8
            for d in deps:
                if d.lower() in user_skill_names:
                    weight -= 0.3
            
            path.append({
                "step": step_num,
                "skill": node,
                "reasoning": reasoning,
                "estimated_difficulty": max(0.1, round(weight, 2))
            })
            step_num += 1
            
    return path
