@echo off
chcp 65001 >nul
set PYTHONIOENCODING=utf-8
cd /d "%~dp0\.."
echo === Dang van ban moi tu danh sach da tai ===
python scripts\dang-van-ban.py
echo.
pause
