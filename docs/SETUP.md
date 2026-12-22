# Windows 11 setup

Use PowerShell from the project root. Verify Python 3.13, Node.js 24, npm 11 and Git. No administrator privileges or database server are needed.

```powershell
python --version
node --version
npm.cmd --version
git --version
python -m venv backend\.venv
.\backend\.venv\Scripts\python.exe -m pip install -r backend\requirements-dev.txt
npm.cmd ci --prefix frontend
```

If Python resolves to the Microsoft Store, use `py -3.13 -m venv backend\.venv`. The development file includes runtime pins. Use requirements.txt alone for API-only use.

## Optional configuration

Defaults work immediately. To customize them, copy the examples once.

```powershell
if (!(Test-Path backend\.env)) { Copy-Item backend\.env.example backend\.env }
if (!(Test-Path frontend\.env)) { Copy-Item frontend\.env.example frontend\.env }
```

Backend settings resolve relative to backend/app/core/config.py. Process variables override the file. HOST and PORT control run.py. DEBUG controls reload and debug output. Keep development bound to loopback. APP_ENV labels the API response. The page displays Vite's build mode independently. Only public values belong in VITE_ variables. Match VITE_API_BASE_URL to the backend address without a path. If changing API_V1_PREFIX, set VITE_API_PREFIX to the same path. Restart both processes after edits.

## Run

In terminal one, use `.\scripts\start-backend.ps1` or

```powershell
Set-Location backend
.\.venv\Scripts\python.exe run.py
```

In terminal two, use `.\scripts\start-frontend.ps1` or

```powershell
Set-Location frontend
npm.cmd run dev
```

The direct commands bypass activation if PowerShell blocks Activate.ps1 or local scripts. No execution policy change is needed. Stop each server with Ctrl+C.

## Check behavior

Open http://127.0.0.1:5173 and expect Running and Connected. Compare the version and UTC time with a fresh GET at http://127.0.0.1:8000/api/v1/health. Each request has its own timestamp. Stop the API, press Tab to focus Refresh connection and press Enter. Expect Disconnected within about five seconds and the previous successful time to remain. Restart the API and retry. Reloading resets the page history. To check invalid JSON handling, temporarily set VITE_API_BASE_URL to http://127.0.0.1:5173 and restart Vite. Its HTML fallback should produce Invalid response. Restore the original value and restart.

## Automated checks

From the root run `.\scripts\run-tests.ps1` or use these individual commands.

```powershell
Set-Location backend
.\.venv\Scripts\python.exe -m pytest -q
.\.venv\Scripts\ruff.exe check .
Set-Location ../frontend
npm.cmd run lint
npm.cmd run typecheck
npm.cmd run build
```

## Troubleshooting

- For missing packages, repeat installation from the root. Check that Python points inside backend/.venv when running tests.
- Inspect busy ports with `Get-NetTCPConnection -LocalPort 8000,5173 -State Listen`. Stop your own previous server or change PORT and VITE_API_BASE_URL together.
- Vite uses a strict port. For a different port use `npm.cmd run dev -- --port 5174` inside frontend. Add the exact browser origin to ALLOWED_ORIGINS as a JSON array and restart the API. The default allowlist includes localhost and 127.0.0.1 on 5173.
- For a blank API documentation page check access to the external CDN scripts. The local /openapi.json endpoint works independently.
