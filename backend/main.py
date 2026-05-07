"""
MediGate AI — Backend Server
FastAPI Application Entry Point
"""

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
import logging

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s [%(levelname)s] %(message)s"
)
logger = logging.getLogger(__name__)

app = FastAPI(
    title="MediGate AI",
    description="Smart Hospital Admission & Triage System",
    version="0.1.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/")
async def root():
    return {
        "app": "MediGate AI",
        "version": "0.1.0",
        "status": "running"
    }


@app.get("/health")
async def health():
    return {"status": "healthy"}


# TODO: Include API routers
# from api import patients, alerts, queue, auth, dashboard
# app.include_router(patients.router, prefix="/api/v1", tags=["patients"])
# app.include_router(alerts.router, prefix="/api/v1", tags=["alerts"])
# app.include_router(queue.router, prefix="/api/v1", tags=["queue"])
# app.include_router(auth.router, prefix="/api/v1/auth", tags=["auth"])
# app.include_router(dashboard.router, prefix="/api/v1", tags=["dashboard"])
