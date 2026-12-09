@echo off
REM Double-click this file to run the portfolio locally.
cd /d "%~dp0"

REM First run only: clear old files, download images, install packages
if not exist "public\projects\launcher-design-and-fabrication\1.png" (
  powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0scripts\setup.ps1"
)
if not exist "node_modules\react-router-dom" call npm install

REM Every run: fetch any images that are new since last time (skips existing ones)
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0scripts\download-images.ps1"

echo.
echo Starting the site at http://localhost:5173  (close this window to stop it)
call npm run dev -- --port 5173 --open
pause
