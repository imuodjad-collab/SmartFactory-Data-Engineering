if (!(Get-Command npm.cmd -ErrorAction SilentlyContinue) -or !(Test-Path "$PSScriptRoot/../frontend/node_modules/.bin/vite.cmd")) {
  throw 'Install Node.js and run npm.cmd ci in frontend.'
}
Push-Location "$PSScriptRoot/../frontend"
try {
  npm.cmd run dev
  exit $LASTEXITCODE
} finally {
  Pop-Location
}
