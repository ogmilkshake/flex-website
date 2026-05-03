#!/usr/bin/env pwsh
# Deploy script — commits any pending changes, pushes to GitHub, deploys to Vercel.
# Usage:
#   .\deploy.ps1                  # commits with auto message, pushes, deploys
#   .\deploy.ps1 "your message"   # commits with given message, pushes, deploys

param([string]$Message = "")

$ErrorActionPreference = "Stop"

Write-Host "=== Deploy to Vercel ===" -ForegroundColor Cyan

# 1. Stage and commit (if there are changes)
$status = git status --porcelain
if ($status) {
    Write-Host "`n[1/3] Committing local changes..." -ForegroundColor Yellow
    git add .
    if (-not $Message) {
        $Message = "update: " + (Get-Date -Format "yyyy-MM-dd HH:mm")
    }
    git commit -m $Message
} else {
    Write-Host "`n[1/3] No local changes to commit." -ForegroundColor Gray
}

# 2. Push to GitHub (origin = therealmilfshake/flexwelder_www)
Write-Host "`n[2/3] Pushing to GitHub..." -ForegroundColor Yellow
git push origin main

# 3. Deploy to Vercel production
Write-Host "`n[3/3] Deploying to Vercel..." -ForegroundColor Yellow
vercel --prod --yes

Write-Host "`n=== Done. ===" -ForegroundColor Green
Write-Host "Live: https://flexwelder-web.vercel.app" -ForegroundColor Cyan
