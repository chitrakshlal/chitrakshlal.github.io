@echo off
REM Uploads this portfolio to github.com/chitrakshlal/chitrakshlal.github.io
REM  - the source code goes to the "main" branch
REM  - the finished website (the dist folder) goes to the "gh-pages" branch,
REM    which GitHub Pages serves at https://chitrakshlal.github.io
REM Run it again any time you change the site.
cd /d "%~dp0"
where git >nul 2>nul || (echo Git is not installed. Get it from https://git-scm.com/download/win then run this again. & pause & exit /b 1)

echo === 1. Building the site ===
call npm run build || (echo Build failed, nothing was uploaded. & pause & exit /b 1)
REM GitHub Pages has no server routing: serve the app for any page link
copy /y dist\index.html dist\404.html >nul
type nul > dist\.nojekyll

echo === 2. Uploading the source code (main) ===
if not exist .git git init
git add -A
git commit -m "Update portfolio"
git branch -M main
git remote remove origin 2>nul
git remote add origin https://github.com/chitrakshlal/chitrakshlal.github.io.git
git push -u origin main || (echo Upload failed. & pause & exit /b 1)

echo === 3. Uploading the website (gh-pages) ===
pushd dist
if exist .git rmdir /s /q .git
git init -q
git add -A
git commit -q -m "Deploy site"
git push -f https://github.com/chitrakshlal/chitrakshlal.github.io.git HEAD:gh-pages
rmdir /s /q .git
popd

echo.
echo Done. Live at https://chitrakshlal.github.io in 1-2 minutes.
echo First time only: GitHub repo Settings, Pages, Source = "Deploy from a branch", Branch = gh-pages / (root), Save.
pause
