@echo off
cd /d "%~dp0"
where python >nul 2>nul
if errorlevel 1 (
  py -3 download_v103.py
) else (
  python download_v103.py
)
pause
