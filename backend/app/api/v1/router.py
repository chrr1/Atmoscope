from fastapi import APIRouter

from app.api.v1 import air_quality, analysis, auth, reports

api_router = APIRouter()
api_router.include_router(auth.router)
api_router.include_router(air_quality.router)
api_router.include_router(analysis.router)
api_router.include_router(reports.router)


@api_router.get("/status", tags=["System"])
def get_api_status():
    """Return basic API status metadata."""
    return {
        "service": "Atmoscope API",
        "version": "1.0.0",
        "status": "ready",
    }
