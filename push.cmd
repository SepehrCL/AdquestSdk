@echo off
rem Sends every change in this folder to GitHub. Vercel then updates the site.
cd /d "%~dp0"
echo.
echo  Changed files:
git -c core.quotepath=false status --short
echo.
git add -A
git diff --cached --quiet
if errorlevel 1 git commit -q -m "update %date% %time:~0,5%"
git pull -q --rebase origin main
if errorlevel 1 goto clash
git push -u origin main
if errorlevel 1 goto failed
echo.
echo  DONE. The site updates in about a minute:
echo  https://adquestsdk.vercel.app
goto end

:clash
git rebase --abort 2>nul
echo.
echo  NOT SENT. No internet, or GitHub has different changes in the same files.
echo  Nothing was lost.
goto end

:failed
echo.
echo  NOT SENT. Check the internet / VPN and the GitHub sign-in, then run it again.

:end
echo.
pause
