from typing import Literal

from pydantic import AwareDatetime, BaseModel


class ApiStatus(BaseModel):
    name: str
    version: str
    status: Literal["running"] = "running"


class Health(BaseModel):
    status: Literal["healthy"] = "healthy"
    service: Literal["smart-factory-api"] = "smart-factory-api"
    version: str
    environment: str
    timestamp: AwareDatetime


class Info(BaseModel):
    name: str = "Smart Factory"
    description: str = "Data Engineering Platform"
    version: str
    layers: list[str] = [
        "Collection & Cleaning",
        "Storage & Modeling",
        "Visualization & AI",
    ]
