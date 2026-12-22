from datetime import UTC, datetime

from fastapi import APIRouter

from app.core.config import settings
from app.schemas.health import Health, Info

router = APIRouter()


@router.get("/health")
def health() -> Health:
    return Health(
        version=settings.app_version,
        environment=settings.app_env,
        timestamp=datetime.now(UTC),
    )


@router.get("/info")
def info() -> Info:
    return Info(version=settings.app_version)
