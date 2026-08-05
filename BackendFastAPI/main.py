import os
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
from app.configs.database import connect_to_db
from app.routes.auth import router as auth_router
from app.routes.interview import router as interview_router

load_dotenv()

origins = os.getenv("CORS_ORIGINS", "http://localhost:5173").split(",")

app = FastAPI(title="GenAI FastAPI Backend")

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth_router, prefix="/api/auth", tags=["auth"])
app.include_router(interview_router, prefix="/api/interview", tags=["interview"])

@app.on_event("startup")
def startup_event():
    connect_to_db()

