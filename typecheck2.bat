@echo off
set PATH=C:\Program Files\nodejs;%PATH%
cd /d "C:\Users\SRAVAN-PC\Desktop\Claude\ironyard-app"
node_modules\.bin\tsc.cmd --noEmit > typecheck-output2.txt 2>&1
echo Done with exit code: %ERRORLEVEL%