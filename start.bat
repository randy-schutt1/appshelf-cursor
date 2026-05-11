@echo off
cd /d "%~dp0"
if not exist node_modules npm install
npm run dev -- -p 3011 -H 127.0.0.1
