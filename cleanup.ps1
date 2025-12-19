# Cleanup Script - Remove junk files before submission
# Run this from the ml-pipeline-builder directory

Write-Host "Cleaning up project for submission..." -ForegroundColor Green

# Remove node_modules (can be reinstalled with npm install)
if (Test-Path "frontend/node_modules") {
    Write-Host "Removing frontend/node_modules..." -ForegroundColor Yellow
    Remove-Item -Recurse -Force "frontend/node_modules"
}

# Remove Python virtual environment (can be recreated)
if (Test-Path "backend/venv") {
    Write-Host "Removing backend/venv..." -ForegroundColor Yellow
    Remove-Item -Recurse -Force "backend/venv"
}

# Remove Python cache
if (Test-Path "backend/__pycache__") {
    Write-Host "Removing backend/__pycache__..." -ForegroundColor Yellow
    Remove-Item -Recurse -Force "backend/__pycache__"
}

# Remove build artifacts
if (Test-Path "frontend/dist") {
    Remove-Item -Recurse -Force "frontend/dist"
}

# Remove package-lock (optional - keeps npm install deterministic)
# Uncomment if you want to remove it
# if (Test-Path "frontend/package-lock.json") {
#     Remove-Item -Force "frontend/package-lock.json"
# }

# Remove OS-specific files
Get-ChildItem -Path . -Include Thumbs.db,.DS_Store -Recurse -Force -ErrorAction SilentlyContinue | Remove-Item -Force

# Remove log files
Get-ChildItem -Path . -Include *.log -Recurse -Force -ErrorAction SilentlyContinue | Remove-Item -Force

# Remove IDE folders (optional)
if (Test-Path ".vscode") {
    Write-Host "Removing .vscode..." -ForegroundColor Yellow
    Remove-Item -Recurse -Force ".vscode"
}

if (Test-Path ".idea") {
    Write-Host "Removing .idea..." -ForegroundColor Yellow
    Remove-Item -Recurse -Force ".idea"
}

Write-Host "`n✅ Cleanup complete!" -ForegroundColor Green
Write-Host "`nYour submission should include:" -ForegroundColor Cyan
Write-Host "  ✓ backend/ (main.py, requirements.txt, __init__.py, .gitignore)"
Write-Host "  ✓ frontend/ (src/, package.json, vite.config.js, index.html, NO node_modules)"
Write-Host "  ✓ sample_data/ (iris.csv, titanic.csv)"
Write-Host "  ✓ README.md"
Write-Host "`nTotal size should be < 5 MB" -ForegroundColor Green
