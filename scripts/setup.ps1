# ------------------------------------------------------------
# One-time setup for the new portfolio.
# Run from the project folder in PowerShell:
#     powershell -ExecutionPolicy Bypass -File .\scripts\setup.ps1
#
# What it does:
#   1. Deletes the old portfolio files (keeps your resume + portrait)
#   2. Fixes the "Public" folder name to lowercase "public" (Vercel needs this)
#   3. Downloads project + experience images from your old site into public\
#   4. Runs npm install
# ------------------------------------------------------------
$ErrorActionPreference = 'Stop'
$root = Split-Path -Parent $PSScriptRoot
Set-Location $root
Write-Host "Working in $root"

# --- 1. Remove old portfolio files -------------------------------------------
$old = @(
  'dist',
  'scripts\remove-bg.mjs',
  'scripts\remove-bg.py',
  'src\components\Homepage.jsx',
  'src\components\Homepage.css',
  'src\index.css',
  'src\components\SiteHeader.jsx'
)
foreach ($p in $old) {
  if (Test-Path $p) { Remove-Item $p -Recurse -Force; Write-Host "Deleted $p" }
}

# --- 2. Public -> public (Windows ignores case, Vercel/Linux does not) -------
$pub = Get-ChildItem -Directory | Where-Object { $_.Name -ceq 'Public' }
if ($pub) {
  Rename-Item 'Public' '_public_tmp'
  Rename-Item '_public_tmp' 'public'
  Write-Host 'Renamed Public -> public'
}
# Old loose files in public\ that the new site doesn't use
$oldPublic = @(
  'public\WhatsApp Image 2026-08-07 at 1.27.24 AM.jpeg',
  'public\assets\Screenshot 2026-08-08 150456.png',
  'public\assets\hero-portrait.jpeg'
)
foreach ($p in $oldPublic) {
  if (Test-Path -LiteralPath $p) { Remove-Item -LiteralPath $p -Force; Write-Host "Deleted $p" }
}
# Kept on purpose: public\assets\Chitraksh Lal Resume.pdf, public\assets\hero-portrait.png, public\favicon.svg

# --- 3. Download images (safe to re-run; skips files you already have) -----
& (Join-Path $PSScriptRoot 'download-images.ps1')

# --- 4. Install packages ------------------------------------------------------
npm install
Write-Host ''
Write-Host 'Setup complete. Run:  npm run dev'
