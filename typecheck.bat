@echo off
cd /d "C:\Users\SRAVAN-PC\Desktop\Claude\ironyard-app"
node_modules\.bin\npm.cmd run typecheck --if-present > typecheck-output.txt 2>&1
echo Done