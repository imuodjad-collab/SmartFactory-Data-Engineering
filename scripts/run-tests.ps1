$python = Join-Path $PSScriptRoot '../backend/.venv/Scripts/python.exe'
if (!(Test-Path $python)) { throw 'Create backend/.venv first. See docs/SETUP.md.' }
if (!(Get-Command npm.cmd -ErrorAction SilentlyContinue) -or !(Test-Path "$PSScriptRoot/../frontend/node_modules/.bin/vite.cmd")) {
  throw 'Install Node.js and run npm.cmd ci in frontend.'
}
Push-Location "$PSScriptRoot/../backend"
try {
  & $python -m ruff check .
  if ($LASTEXITCODE) { exit $LASTEXITCODE }
  & $python -m pytest -q
  if ($LASTEXITCODE) { exit $LASTEXITCODE }
  Set-Location ../frontend
  npm.cmd run lint
  if ($LASTEXITCODE) { exit $LASTEXITCODE }
  npm.cmd run build
  exit $LASTEXITCODE
} finally {
  Pop-Location
}
