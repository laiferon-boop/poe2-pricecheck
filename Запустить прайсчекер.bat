@echo off
chcp 65001 >nul
cd /d "%~dp0"
rem pythonw лежит рядом с python.exe, но в PATH его может не быть
for /f "delims=" %%P in ('where python 2^>nul') do (
  if exist "%%~dpPpythonw.exe" (
    start "" "%%~dpPpythonw.exe" -I app.py
    goto :eof
  )
)
start "" /min python -I app.py
