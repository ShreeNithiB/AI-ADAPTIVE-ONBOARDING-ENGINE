def normalize_skills(skills: list) -> list:
    """
    Since we use a statistical generic keyword extractor (Yake),
    we perform a simple deduplication pass-through rather than dropping unknown items.
    """
    return list(set(skills))
