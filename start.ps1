# BillGenius Start Script for Windows
# Run this script with: .\start.ps1

Write-Host "🚀 Starting BillGenius..." -ForegroundColor Cyan
Write-Host ""

# Check if .env exists
if (-not (Test-Path "backend\.env")) {
    Write-Host "❌ backend/.env file not found!" -ForegroundColor Red
    Write-Host "Please run setup.ps1 first or create the .env file manually." -ForegroundColor Yellow
    exit 1
}

# Check if node_modules exist
if (-not (Test-Path "frontend\node_modules")) {
    Write-Host "❌ Frontend dependencies not installed!" -ForegroundColor Red
    Write-Host "Please run: npm run install:frontend" -ForegroundColor Yellow
    exit 1
}

if (-not (Test-Path "backend\node_modules")) {
    Write-Host "❌ Backend dependencies not installed!" -ForegroundColor Red
    Write-Host "Please run: npm run install:backend" -ForegroundColor Yellow
    exit 1
}

Write-Host "✅ Starting frontend and backend servers..." -ForegroundColor Green
Write-Host ""
Write-Host "Frontend: http://localhost:3000" -ForegroundColor Cyan
Write-Host "Backend:  http://localhost:3001" -ForegroundColor Cyan
Write-Host ""
Write-Host "Press Ctrl+C to stop both servers" -ForegroundColor Yellow
Write-Host ""

npm run dev
