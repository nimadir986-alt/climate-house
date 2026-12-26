@echo off
cd /d "%~dp0"
where python >nul 2>nul
if errorlevel 1 (
  py -3 download_v105.py
) else (
  python download_v105.py
)
pause
