# 🧭 CogniRoute: AI-Adaptive Onboarding Engine

> *CogniRoute isn't just a resume parser—it's a Graph-RAG autonomous engine that mathematically calculates the shortest, hyper-personalized learning pathway from what a developer knows to what an engineering team needs.*

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Python](https://img.shields.io/badge/python-3.10+-orange.svg)
![FastAPI](https://img.shields.io/badge/FastAPI-0.103+-009688.svg)
![React](https://img.shields.io/badge/React-18.2-61DAFB.svg)

## 📌 Problem Statement
Companies waste millions of dollars forcing senior engineers to watch beginner tutorials during onboarding. Standard parsers just output "Match" or "No Match" without contextualizing the candidate's core competency. We need a system that adapts the learning curve based on semantic, pre-existing knowledge.

## ✨ Core Innovations
- **Graph-Based Adaptive Learning:** Treats tech skills as a Directed Acyclic Graph (DAG). Uses Topological Sorting and Dijkstra's Algorithm to bypass tutorials for foundational concepts a user already knows.
- **Deficit Topography:** Instead of matching strict keywords, the system calculates semantic distance. (e.g., Mapping PyTorch knowledge to a TensorFlow role to identify precise gaps).
- **Dynamic Re-routing:** As a candidate completes modules, the graph updates and recalculates the continuous Time-to-Productivity.
- **Explainable AI Traces:** The platform explicitly explains *why* a module was assigned via reasoning trace layers.

---

## 🏗 System Architecture & Data Flow

```text
[PDF Upload] → [OCR / pdfplumber] → [Mistral/FastAPI Extraction]
                                              │
                                              ▼
[NetworkX Skill Graph] ← [Semantic Vector Normalization]
           │
           ▼
[Delta Topo-Sort Algorithm] → [Next.js Map / Recharts Visualization]
```

### 💻 Tech Stack
* **Brain:** Open-Source LLMs (Mistral / NLP Simulation)
* **Nervous System:** NetworkX Graph Theory + FastAPI (Python async)
* **Face:** React (Vite) + Tailwind CSS 

---

## 🚀 Setup & Execution

### 1. The Backend (FastAPI Engine)
Navigate to the `backend` directory, install requirements, and run the server.

```bash
cd backend
python -m venv venv
# Windows: venv\Scripts\activate
# Mac/Linux: source venv/bin/activate

pip install -r requirements.txt
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```
*The API runs at `http://localhost:8000`*

### 2. The Frontend (React Dashboard)
Navigate to the `frontend` directory, install Node modules, and boot up Vite.

```bash
cd frontend
npm install
npm run dev
```
*The Dashboard is accessible at `http://localhost:5173`*

---

## 📡 Core API Endpoints

### `POST /api/analyze`
Accepts a candidate's `resume` (PDF) and the required `jd_text` via `multipart/form-data`.

**Sample JSON Response:**
```json
{
  "extracted_resume_skills": [
    {"skill": "JavaScript", "confidence": 0.9, "level": "Intermediate"}
  ],
  "extracted_jd_skills": ["React", "Next.js", "Docker"],
  "skill_gaps": {
    "missing_skills": ["React", "Next.js", "Docker"],
    "severity": "Medium"
  },
  "learning_pathway": [
    {
      "step": 1,
      "skill": "React",
      "reasoning": "Recommended React because it is missing and depends on JavaScript.",
      "estimated_difficulty": 0.5
    }
  ]
}
```

---

## 🤝 Contributing
Feel free to open issues, submit pull requests, and contribute to the growth of this project.

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request
