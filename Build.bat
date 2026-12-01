@echo off
setlocal

:: Remove any you don't need. Tkinter ships with Python (no download).
set PACKAGES=customtkinter ttkbootstrap PyQt6 PySide6 flet kivy dearpygui wxPython pywebview nicegui toga textual

cd /d "%~dp0"

set PY=
where python >nul 2>&1 && set PY=python
if not defined PY where py >nul 2>&1 && set PY=py -3
if not defined PY (
    echo ERROR: Python not found. Install from python.org and add to PATH.
    pause
    exit /b 1
)

if not exist venv\Scripts\activate.bat (
    echo Creating virtual environment...
    %PY% -m venv venv || goto :error
)
call venv\Scripts\activate.bat || goto :error

echo Downloading packages...
python -m pip install --upgrade pip || goto :error

:: Install one by one so a single failure doesn't stop the rest
for %%P in (%PACKAGES%) do (
    echo.
    echo --- Installing %%P ---
    python -m pip install %%P || echo WARNING: %%P failed, skipping
)

python -m pip freeze > requirements.txt

echo.
echo Done. Activate with: venv\Scripts\activate
pause
exit /b 0

:error
echo.
echo Download FAILED (error code %errorlevel%)
pause
exit /b 1
