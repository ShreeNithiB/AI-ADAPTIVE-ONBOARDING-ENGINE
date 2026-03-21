import networkx as nx

def generate_roadmap(missing_skills: list, user_skills: list) -> list:
    """
    Generate optimized learning path using Graph Algorithms (Modified Dijkstra & Topological Sort).
    """
    if not missing_skills:
        return []

    # Map user confidence for quick lookup
    confidence_map = {s["skill"].lower(): s.get("confidence", 0.0) for s in user_skills}

    # Base difficulties (scale 1-10)
    base_difficulty = {
        "javascript": 4, "react": 6, "node": 5, "typescript": 5, "next.js": 7,
        "python": 3, "django": 6, "fastapi": 5,
        "docker": 6, "kubernetes": 8, "aws": 8, "sql": 4, "java": 5,
        "c++": 7, "c#": 5, "go": 6, "rust": 8, "git": 2, "linux": 5
    }

    dependencies = {
        "JavaScript": [],
        "React": ["JavaScript"],
        "Node": ["JavaScript"],
        "TypeScript": ["JavaScript"],
        "Next.js": ["React", "TypeScript"],
        "Python": [],
        "Django": ["Python"],
        "FastAPI": ["Python"],
        "Docker": ["Linux"],
        "Kubernetes": ["Docker"],
        "AWS": [],
        "SQL": [],
        "Java": [],
        "C++": [],
        "C#": [],
        "Go": [],
        "Rust": [],
        "Git": [],
        "Linux": []
    }

    valid_nodes = {k.lower(): k for k in dependencies.keys()}
    
    G = nx.DiGraph()

    # Build the graph
    for skill, deps in dependencies.items():
        G.add_node(skill)
        for dep in deps:
            G.add_edge(dep, skill)
            
    # Dynamically inject unknown missing skills into the graph with isolated edges
    for skill in missing_skills:
        if skill.lower() not in valid_nodes:
            valid_nodes[skill.lower()] = skill
            G.add_node(skill)
            base_difficulty[skill.lower()] = 5

    # Virtual START node represents the user's current baseline
    G.add_node("START")

    # Connect START to root nodes
    in_degrees = dict(G.in_degree())
    for node, deg in in_degrees.items():
        if deg == 0 and node != "START":
            G.add_edge("START", node)

    # Assign edge weights using the algorithm: weight = base_difficulty * (1 - user_confidence)
    for u, v in G.edges():
        if v == "START": continue
        diff = base_difficulty.get(v.lower(), 5)
        conf = float(confidence_map.get(v.lower(), 0.0))
        
        weight = diff * (1.0 - conf)
        # Prevent 0-weight edges so Dijkstra computes strictly increasing paths
        G[u][v]['weight'] = max(0.1, weight)

    roadmap_nodes = set()
    distances = {}
    
    for req in missing_skills:
        req_node = valid_nodes.get(req.lower(), req)
        try:
            # 1. Modified Dijkstra Shortest Path 
            path = nx.dijkstra_path(G, "START", req_node, weight="weight")
            
            # 2. Extract path distances
            for path_node in path:
                if path_node != "START":
                    roadmap_nodes.add(path_node)
                    if path_node not in distances:
                        # Store cumulative distance (cost) to sort the learning priority
                        distances[path_node] = nx.dijkstra_path_length(G, "START", path_node, weight="weight")
                        
        except nx.NetworkXNoPath:
            roadmap_nodes.add(req_node)
            distances[req_node] = 999
            
    # 3. Graph-based Adaptive Path Optimization:
    # Extract the subgraph containing only the necessary skills for the optimal path
    optimal_subgraph = G.subgraph(roadmap_nodes)
    
    try:
        # 4. Apply Topological Sorting to explicitly guarantee dependency order
        topo_sorted_nodes = list(nx.topological_sort(optimal_subgraph))
        
        # Tie-break independent nodes by their weighted shortest path cost (easiest first)
        ordered_roadmap = sorted(topo_sorted_nodes, key=lambda x: distances.get(x, 999))
    except nx.NetworkXUnfeasible:
        # Fallback if the graph somehow contains a cycle
        ordered_roadmap = sorted(list(roadmap_nodes), key=lambda x: distances.get(x, 999))
        
    return ordered_roadmap
