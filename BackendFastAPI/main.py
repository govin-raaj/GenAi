import os
from dotenv import load_dotenv
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.configs.database import connect_to_db, close_db
from app.routes.auth import router as auth_router
from app.routes.interview import router as interview_router

load_dotenv()

app = FastAPI(
    title="AI Interview Preparation API",
    version="1.0.0"
)


# ------------------------
# Database Events
# ------------------------

@app.on_event("startup")
def startup():
    connect_to_db()


@app.on_event("shutdown")
def shutdown():
    close_db()


# ------------------------
# CORS Configuration
# ------------------------

app.add_middleware(
    CORSMiddleware,
    allow_origins=["https://gen-ai-omega-liart.vercel.app","http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# ------------------------
# Routes
# ------------------------

app.include_router(auth_router,prefix="/api/auth",tags=["Authentication"])

app.include_router(interview_router,prefix="/api/interview",tags=["Interview"])


# ------------------------
# Health Check
# ------------------------

@app.get("/")
def root():
    return {
        "message": "AI Interview Preparation Backend is running."
    }