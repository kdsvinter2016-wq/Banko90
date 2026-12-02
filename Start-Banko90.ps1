$ErrorActionPreference = 'Stop'
Set-Location -LiteralPath $PSScriptRoot

Write-Host 'Banko 90 startes p� http://localhost:8080' -ForegroundColor Green
Write-Host 'Stop serveren med Ctrl+C i dette vindue.' -ForegroundColor DarkGray

python -m http.server 8080 --bind 0.0.0.0

