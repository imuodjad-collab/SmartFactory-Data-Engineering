$python = Join-Path $PSScriptRoot '../backend/.venv/Scripts/python.exe'
if (!(Test-Path $python)) { throw 'Create backend/.venv first. See docs/SETUP.md.' }
Push-Location "$PSScriptRoot/../backend"
try {
  & $python -c 'import fastapi, uvicorn, pydantic_settings'
  if ($LASTEXITCODE) { throw 'Install backend requirements first. See docs/SETUP.md.' }
  & $python run.py
  exit $LASTEXITCODE
} finally {
  Pop-Location
}
