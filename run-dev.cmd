@echo off
cd /d "%~dp0"
npm run dev -- --port 5173 --configLoader native > vite-dev.out.log 2> vite-dev.err.log
