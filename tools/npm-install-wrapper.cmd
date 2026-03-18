@echo off
setlocal
set PATH=C:\Progra~1\nodejs;%PATH%
call "C:\Progra~1\nodejs\npm.cmd" install
exit /b %ERRORLEVEL%
