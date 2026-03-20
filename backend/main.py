from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes import analysis

app = FastAPI(title="AI-Adaptive Onboarding Engine")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(analysis.router, prefix="/api")

@app.get("/")
def root():
    return {"message": "Welcome to the AI-Adaptive Onboarding API"}
