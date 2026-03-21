from openai import OpenAI
from pydantic import BaseModel
import json

class Insights(BaseModel):
    profile_insight: str
    market_insight: str
    readiness: int

def generate_insights(gap_data: dict, required_skills: list, api_key: str) -> dict:
    if not api_key:
        return {"profile_insight": "Need API Key.", "market_insight": "", "readiness": 0}
        
    client = OpenAI(api_key=api_key)
    prompt = f"""
    Gap Data: {json.dumps(gap_data)}
    Required Skills: {', '.join(required_skills)}
    
    You are a Sorting Hat Insight Generator for Gen-Z wizards mapping their career path. 
    1. Generate a brief Gen-Z Harry Potter themed `profile_insight` acknowledging their current skills/weaknesses. (use emojis like ⚡️, 🏰, ✨, 'W rizz', 'muggle', 'spells').
    2. Generate a Gen-Z Harry Potter themed `market_insight` regarding the skills required by the prophecy (the Job).
    3. Calculate an exact `readiness` integer 0-100 based heavily on how many required skills are in the strong/weak categories.
    """
    
    response = client.beta.chat.completions.parse(
        model="gpt-4o-mini",
        messages=[{"role": "system", "content": "You are a Gen-Z Sorting Hat."}, {"role": "user", "content": prompt}],
        response_format=Insights,
    )
    res = response.choices[0].message.parsed
    return {"profile_insight": res.profile_insight, "market_insight": res.market_insight, "readiness": res.readiness}
