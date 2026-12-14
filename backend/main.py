
from fastapi import FastAPI

app = FastAPI(
    title="MedVision AI",
    description="Medical Image Analysis Research API",
    version="0.1.0"
)


@app.get("/")
def home():
    return {
        "message": "Welcome to MedVision AI",
        "status": "Backend is running"
    }


@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "service": "MedVision AI Backend"
    }
