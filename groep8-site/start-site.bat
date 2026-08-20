and the cui@echo off

cd /d "%~dp0"

title Groep 8 Oefensite



echo.

echo  Groep 8 Oefensite - lokale server

echo  ==================================

echo.



REM Find a working port (8080 often gets stuck on Windows)

set PORT=8080

powershell -NoProfile -Command "$p=8080; foreach($port in 8080,8888,3000,5500){ try { $c=New-Object Net.Sockets.TcpClient; $c.Connect('127.0.0.1',$port); $c.Close(); continue } catch { $p=$port; break } }; Set-Content -Path '%TEMP%\groep8-port.txt' -Value $p -NoNewline"

set /p PORT=<%TEMP%\groep8-port.txt



echo  Starting on http://localhost:%PORT%

echo  Keep this window OPEN while using the site.

echo  Press Ctrl+C to stop.

echo.



start "" "http://localhost:%PORT%"

python -m http.server %PORT%

if errorlevel 1 (

  echo.

  echo  ERROR: Could not start server.

  echo  - Install Python from python.org

  echo  - Or open index.html directly in Chrome/Edge

  echo.

  pause

)


