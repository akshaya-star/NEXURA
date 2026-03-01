@echo off
cd /d "%~dp0"
echo Starting NEXURA Backend on http://127.0.0.1:8000
echo.
py -m uvicorn main:app --reload --host 127.0.0.1 --port 8000
pause
