# Lance le backend FastAPI (port 8000) puis Flutter (Chrome) en une seule commande.
$ErrorActionPreference = "Stop"

$RootDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$BackendDir = Join-Path $RootDir "kreyola-backend"
$UvicornExe = Join-Path $BackendDir ".venv\Scripts\uvicorn.exe"

if (-not (Test-Path $UvicornExe)) {
    Write-Error "Environnement virtuel introuvable : $UvicornExe"
}

Write-Host "Demarrage du backend FastAPI sur http://127.0.0.1:8000 ..." -ForegroundColor Cyan
$backendProc = Start-Process -FilePath $UvicornExe `
    -ArgumentList "main:app", "--reload", "--port", "8000" `
    -WorkingDirectory $BackendDir `
    -PassThru

try {
    Start-Sleep -Seconds 2
    Write-Host "Demarrage de KREYOLA (Flutter Chrome) ..." -ForegroundColor Green
    Set-Location $RootDir
    flutter run -d chrome --web-browser-flag="--autoplay-policy=no-user-gesture-required"
}
finally {
    if ($backendProc -and -not $backendProc.HasExited) {
        Write-Host "Arret du backend FastAPI..." -ForegroundColor Yellow
        Stop-Process -Id $backendProc.Id -Force
    }
}
