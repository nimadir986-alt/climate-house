@echo off
cd /d "%~dp0"
python build_reference_gallery.py --download
pause
