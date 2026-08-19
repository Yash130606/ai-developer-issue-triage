from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.issues import router as issue_router
from app.api.auth import router as auth_router
from app.database.connection import Base, engine
from app.models import AIAnalysis, Issue


Base.metadata.create_all(bind=engine)


app = FastAPI(
    title="AI Developer Issue Triage & Resolution System",
    description="AI-powered software issue triage and resolution recommendation API.",
    version="0.1.0",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


app.include_router(issue_router)
app.include_router(auth_router)


@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "service": "AI Developer Issue Triage API",
        "version": "0.1.0",
    }