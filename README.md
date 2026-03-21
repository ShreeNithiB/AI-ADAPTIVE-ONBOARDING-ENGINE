# 🧭 AI-Adaptive Onboarding Engine

> *Stop wasting millions forcing senior engineers through beginner tutorials. The AI-Adaptive Onboarding Engine is a Graph-Based Autonomous System that mathematically calculates the shortest, hyper-personalized learning pathway from what a candidate knows to exactly what an engineering team needs.*

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Python](https://img.shields.io/badge/python-3.10+-orange.svg)
![FastAPI](https://img.shields.io/badge/FastAPI-0.103+-009688.svg)
![React](https://img.shields.io/badge/React-18.2-61DAFB.svg)
![NetworkX](https://img.shields.io/badge/NetworkX-3.1-blue.svg)

---

## ✨ Core Innovations & Features

- **Graph-Based Adaptive Learning (DAGs)**: Treats tech skills as a Directed Acyclic Graph (DAG). Utilizes Topological Sorting and Dijkstra's Algorithm to logically sequence learning paths while prioritizing foundational prerequisites.
- **Intelligent Fast-Tracking**: The engine actively calculates a candidate's existing semantic knowledge. If a candidate knows Python but needs Machine Learning, the engine assigns a "Fast-Tracked" status, cutting estimated learning bounds dynamically and returning `Time Optimization %` metrics.
- **Automated Checkpoints & Interleaves**: The custom Expert System evaluates the topographical depth of the tree to automatically inject *Validation Quizzes* and *Integration Mini-Projects* globally along the roadmap to guarantee true onboarding competency.
- **Premium Explainable AI Traces**: All graphs generate a backend reasoning trace detailing *why* an assignment occurred based on priority ranks, JD necessity, and depth-impact matrices.
- **Next-Generation UX/UI**: A sleek, dark-themed, glassmorphic React dashboard featuring Framer Motion visuals, dynamic progress trackers, and interactive confidence gauges.

---

## 🏗 System Architecture & Data Flow

```text
[PDF Upload] → [NLP / Regex Extraction] → [FastAPI JSON Schema Router]
                                                  │
                                                  ▼
[NetworkX Skill Graph] ← [Semantic Dijkstra Normalization Layer]
             │
             ▼
[Calculated Delta Nodes + Optimized Timings + Skill Profiling]
             │
             ▼
[React 18 Dashboard ↔ Framer Motion Vis ↔ Interactive Explainability Context]
```

### 💻 Tech Stack
* **Brain**: NetworkX Graph Theory + Advanced Python Algorithm Logic + OpenAI Fallbacks
* **Nervous System**: FastAPI (Python async runtime)
* **Face**: React (Vite), Tailwind CSS, Framer Motion, Lucide Icons

---

## 🚀 Setup & Execution

### 1. The Backend (FastAPI Engine)
Navigate to the `backend` directory, install requirements, and run the server.

```bash
cd backend
python -m venv venv

# Windows
venv\Scripts\activate
# Mac/Linux
source venv/bin/activate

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
*The Dashboard is successfully served at `http://localhost:5173`*

---

## 📡 API Response Architecture

### `POST /api/analyze`
Generates the core AI topological sequence. Processes form-data bridging a Candidate's CV against the target Job Description context.

**Sample Schema Output:**
```json
{
  "skill_gaps": {
    "missing_skills": ["React", "FastAPI", "Docker"],
    "severity": "High"
  },
  "adaptive_roadmap": {
    "total_time": "52 hrs",
    "optimized_time": "36 hrs",
    "time_saved": "30%",
    "readiness_score": 45,
    "user_skill_profile": [
      { "skill": "JavaScript", "confidence": 0.9, "level": "Strong" }
    ],
    "learning_path": [
      {
         "step": 1,
         "skill": "React",
         "level": "Adaptive",
         "estimated_hours": 25,
         "optimized_hours": 15,
         "fast_track": true,
         "learning_objectives": ["Hooks", "React Components"],
         "reasoning": {
           "missing": true,
           "required_in_jd": true,
           "dependency": ["JavaScript"],
           "priority": 0.9,
           "learning_impact": "High"
         }
      }
    ]
  }
}
```

---

## 🤝 Contributing
Feel free to open issues, submit pull requests, and contribute to the growth of this project!

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingOptimization`)
3. Commit your Changes (`git commit -m 'feat: Add some Amazing Optimization'`)
4. Push to the Branch (`git push origin feature/AmazingOptimization`)
5. Open a Pull Request
