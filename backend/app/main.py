import logging

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.api.v1.router import router
from app.core.config import settings
from app.core.logging import configure_logging
from app.schemas.health import ApiStatus

configure_logging()
app = FastAPI(
    title=settings.app_name, version=settings.app_version, debug=settings.debug
)
app.add_middleware(
    CORSMiddleware, allow_origins=settings.allowed_origins, allow_methods=["GET"]
)
app.include_router(router, prefix=settings.api_v1_prefix)


@app.get("/")
def root() -> ApiStatus:
    return ApiStatus(name=settings.app_name, version=settings.app_version)


logging.getLogger(__name__).info("API routes registered")
