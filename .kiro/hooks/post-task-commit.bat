@echo off
REM Post-task commit hook for automated git commits (Windows)
REM Usage: post-task-commit.bat "Task 1.1 Complete: Description of what was done"

if "%~1"=="" (
    echo Usage: %0 "commit message"
    exit /b 1
)

REM Stage all changes
git add .

REM Check if there are changes to commit
git diff --staged --quiet
if %errorlevel% equ 0 (
    echo No changes to commit
    exit /b 0
)

REM Commit with the provided message
git commit -m "%~1"

echo ✅ Committed changes: %~1