import os
from pathlib import Path
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
from app.configs.database import connect_to_db
from app.routes.auth import router as auth_router
from app.routes.interview import router as interview_router

base_dir = Path(__file__).resolve().parent
for env_path in [base_dir / ".env", base_dir.parent / "Backend" / ".env"]:
    if env_path.exists():
        load_dotenv(env_path)
        break
else:
    load_dotenv()

app = FastAPI(title="GenAI FastAPI Backend")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_router, prefix="/api/auth", tags=["auth"])
app.include_router(interview_router, prefix="/api/interview", tags=["interview"])

@app.on_event("startup")
def startup_event():
    connect_to_db()

@app.get("/")
def health_check():
    return {"message": "Backend is running"}
