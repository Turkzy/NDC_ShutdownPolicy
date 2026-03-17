@echo off
REM Run Shutdown Reminder in production mode (for Task Scheduler or manual run).
REM Ensure you have run "npm run build" once before using this.
cd /d "%~dp0"
set NODE_ENV=production
REM App path without trailing backslash (Electron expects directory path only)
set "APPDIR=%~dp0"
if "%APPDIR:~-1%"=="\" set "APPDIR=%APPDIR:~0,-1%"
"%~dp0node_modules\electron\dist\electron.exe" "%APPDIR%" --reminder
