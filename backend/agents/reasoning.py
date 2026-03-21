from openai import OpenAI
from pydantic import BaseModel
import json

class ReasoningList(BaseModel):
    explanations: list[str]

def explain_recommendations(roadmap: list, gap_data: dict, api_key: str) -> list:
    if not roadmap or not api_key: return []
        
    client = OpenAI(api_key=api_key)
    prompt = f"Roadmap: {roadmap}. Gap: {json.dumps(gap_data)}. Explain why each skill is needed in 1 magical Gen-Z Harry Potter sentence per skill (e.g., 'You need AutoCAD to cast the final schematic spell! ⚡️'). Exactly {len(roadmap)} explanations corresponding to the order of the roadmap."
    
    response = client.beta.chat.completions.parse(
        model="gpt-4o-mini",
        messages=[
            {"role": "system", "content": "You are a Gen-Z Magical Reasoning Agent."},
            {"role": "user", "content": prompt}
        ],
        response_format=ReasoningList,
    )
    return response.choices[0].message.parsed.explanations
