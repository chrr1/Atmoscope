import asyncio
import os
from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.v1.router import api_router
from app.core.config import settings
from app.core.database import SessionLocal
from app.services.waqi_sync import sync_waqi_solo_manahan

SYNC_INTERVAL_SECONDS = 3600  # 1 hour


def _run_sync_once() -> None:
    db = SessionLocal()
    try:
        sync_waqi_solo_manahan(db)
    finally:
        db.close()


async def _hourly_waqi_sync_loop() -> None:
    """Periodically sync WAQI Solo Manahan readings every hour."""
    while True:
        if settings.WAQI_API_TOKEN.strip():
            await asyncio.to_thread(_run_sync_once)
        await asyncio.sleep(SYNC_INTERVAL_SECONDS)


@asynccontextmanager
async def lifespan(app: FastAPI):
    if os.getenv("VERCEL"):
        yield
        return

    task = asyncio.create_task(_hourly_waqi_sync_loop())
    try:
        yield
    finally:
        task.cancel()
        try:
            await task
        except asyncio.CancelledError:
            pass


app = FastAPI(
    title=settings.APP_NAME,
    version="1.0.0",
    description="Urban Air Quality & Monitoring Intelligence Platform API for Surakarta",
    lifespan=lifespan,
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.get("/health", tags=["System"])
def health_check():
    """Health check endpoint."""
    return {"status": "ok", "app": settings.APP_NAME}


app.include_router(api_router, prefix="/api/v1")
