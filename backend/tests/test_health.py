from datetime import UTC, datetime, timedelta

import pytest
from fastapi.testclient import TestClient

from app.core.config import Settings, settings
from app.main import app

client = TestClient(app)
health_url = settings.api_v1_prefix + "/health"


def test_root_status():
    assert client.get("/").status_code == 200


def test_root_info():
    assert client.get("/").json() == {
        "name": settings.app_name,
        "version": settings.app_version,
        "status": "running",
    }


def test_health_status():
    assert client.get(health_url).status_code == 200


def test_health_structure():
    data = client.get(health_url).json()
    assert isinstance(data.pop("timestamp"), str)
    assert data == {
        "status": "healthy",
        "service": "smart-factory-api",
        "version": settings.app_version,
        "environment": settings.app_env,
    }


def test_current_utc():
    before = datetime.now(UTC)
    timestamp = datetime.fromisoformat(client.get(health_url).json()["timestamp"])
    assert timestamp.utcoffset() == timedelta(0)
    assert before <= timestamp <= datetime.now(UTC)


def test_info():
    response = client.get(settings.api_v1_prefix + "/info")
    assert response.status_code == 200
    assert response.json() == {
        "name": "Smart Factory",
        "description": "Data Engineering Platform",
        "version": settings.app_version,
        "layers": ["Collection & Cleaning", "Storage & Modeling", "Visualization & AI"],
    }


def test_unknown_route():
    assert client.get("/missing").status_code == 404


@pytest.mark.parametrize("origin", settings.allowed_origins)
def test_allowed_origin(origin: str):
    headers = {"Origin": origin, "Access-Control-Request-Method": "GET"}
    for response in (
        client.options(health_url, headers=headers),
        client.get(health_url, headers=headers),
    ):
        assert response.status_code == 200
        assert response.headers["access-control-allow-origin"] == origin


def test_denied_origin():
    response = client.get(health_url, headers={"Origin": "https://unknown.invalid"})
    assert "access-control-allow-origin" not in response.headers


def test_defaults(monkeypatch: pytest.MonkeyPatch):
    for field in Settings.model_fields:
        monkeypatch.delenv(field.upper(), raising=False)
    defaults = Settings(_env_file=None)
    assert (defaults.app_name, defaults.app_version, defaults.app_env) == (
        "Smart Factory API",
        "0.1.0",
        "development",
    )
    with TestClient(app) as session:
        assert session.get("/").is_success
