# Smart Factory

**Data Engineering Platform · v0.1.0**

Smart Factory aims to make the journey from raw data to reproducible analysis visible through a navigable industrial factory. Each building will open a workspace for a specific operation.

## What runs today

A responsive React status page checks a FastAPI service on load and on manual refresh. It reports connection failures, invalid payloads, the API version and the most recent successful UTC check. The backend publishes typed JSON and OpenAPI documentation. There is no dataset processing or 3D scene yet.

| Planned layer | Buildings | Objective |
| --- | --- | --- |
| Collection & Cleaning | Data Reception, Quality Control | Preserve originals and validate inputs |
| Storage & Modeling | Data Processing, Data Warehouse | Transform and publish trusted versions |
| Visualization & AI | Analytics Center, AI Laboratory | Analyze results and compare models |

Later releases will add versioning, lineage, approvals, orchestration and recovery. See the [roadmap](docs/ROADMAP.md) and [architecture](docs/ARCHITECTURE.md).

## Repository

- `frontend/src` holds React, TypeScript, React Router, Lucide and Tailwind CSS code built with Vite.
- `backend/app` holds FastAPI, Pydantic settings, routes and schemas. Uvicorn serves the API. Tests use pytest and HTTPX.
- `data` reserves Bronze, Silver, Gold, quarantine and sample folders.
- `warehouse`, `orchestration`, `machine_learning`, `infrastructure` and `assets/blender` reserve future work.
- `scripts` contains local PowerShell helpers. `docs` contains the development guides.

## Windows quick start

Use Python 3.13, Node 24, npm and Git. From the repository root run once

```powershell
python -m venv backend\.venv
.\backend\.venv\Scripts\python.exe -m pip install -r backend\requirements-dev.txt
npm.cmd ci --prefix frontend
```

Run `.\scripts\start-backend.ps1` and `.\scripts\start-frontend.ps1` in separate terminals. Open [System status](http://127.0.0.1:5173). Defaults work without environment files. See [Windows setup](docs/SETUP.md) for manual commands and troubleshooting.

Run `.\scripts\run-tests.ps1` for Ruff, pytest, ESLint, TypeScript and a production build. Format with `npm.cmd run format --prefix frontend` and `.\backend\.venv\Scripts\ruff.exe format backend`.

## Local API

| GET path | Result |
| --- | --- |
| [Root](http://127.0.0.1:8000/) | API name, release and running status |
| [Health](http://127.0.0.1:8000/api/v1/health) | Service identity, environment, version and current UTC time |
| [Info](http://127.0.0.1:8000/api/v1/info) | Platform description and planned layers |

Explore [Swagger UI](http://127.0.0.1:8000/docs), [ReDoc](http://127.0.0.1:8000/redoc) or the [OpenAPI schema](http://127.0.0.1:8000/openapi.json).
