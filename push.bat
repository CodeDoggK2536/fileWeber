@echo off
setlocal

echo ========================================
echo   fileWeber - Push to Gitea + GitHub
echo ========================================
echo.

REM Check for uncommitted changes
git diff --quiet --cached
if errorlevel 1 (
    echo [!] You have staged but uncommitted changes. Please commit first.
    pause
    exit /b 1
)

REM Step 1: Push master to Gitea
echo [1/3] Pushing master to Gitea (origin)...
git push origin master
if errorlevel 1 (
    echo [!] Push to Gitea failed.
    pause
    exit /b 1
)
echo      Done.
echo.

REM Step 2: Sync github branch from master
echo [2/3] Syncing github branch from master...
git checkout github
git merge master --no-edit -X ours

REM Re-remove resource/ from tracking (in case master added new files)
git rm -r --cached resource/ 2>nul
git add .gitignore
git diff --cached --quiet
if errorlevel 1 (
    git commit -m "sync: merge from master (exclude resource/)"
)
echo      Done.
echo.

REM Step 3: Push github branch to GitHub
echo [3/3] Pushing github to GitHub...
git push github github:main
if errorlevel 1 (
    echo [!] Push to GitHub failed.
    git checkout master
    pause
    exit /b 1
)
echo      Done.
echo.

REM Switch back to master
git checkout master

echo ========================================
echo   All done! Pushed to both repos.
echo ========================================
pause
