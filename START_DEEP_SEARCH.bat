@echo off
cd /d "%~dp0"
python update_catalog_photos.py
if errorlevel 1 echo Error - see terminal
pause
