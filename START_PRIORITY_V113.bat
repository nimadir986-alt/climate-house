@echo off
cd /d "%~dp0"
python priority_download_v113.py
if errorlevel 1 echo Python 3 and Pillow required. Install: python -m pip install Pillow
if exist priority_candidates_v113\review.html start "" priority_candidates_v113\review.html
pause
