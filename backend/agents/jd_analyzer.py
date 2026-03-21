from openai import OpenAI
from pydantic import BaseModel

class JDExtraction(BaseModel):
    skills: list[str]

def analyze_jd(jd_text: str, api_key: str) -> list:
    if not api_key: return []
        
    client = OpenAI(api_key=api_key)
    response = client.beta.chat.completions.parse(
        model="gpt-4o-mini",
        messages=[
            {"role": "system", "content": "Extract all technical requirements, hard skills, software, domains, and tools from the JD. Be extremely thorough and precise to detect non-software engineering skills like Industrial systems (PLC, SCADA, HMI, VFD, AutoCAD). Return clean strings."},
            {"role": "user", "content": jd_text}
        ],
        response_format=JDExtraction,
    )
    return response.choices[0].message.parsed.skills
