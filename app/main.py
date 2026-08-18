from fastapi import FastAPI

app = FastAPI(
    title="AI Developer Issue Triage & Resolution System",
    description="AI-powered software issue triage and resolution recommendation API.",
    version="0.1.0",
)


@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "service": "AI Developer Issue Triage API",
        "version": "0.1.0",
    }