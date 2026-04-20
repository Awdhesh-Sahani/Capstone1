@echo off
echo ==============================================
echo Task Management System MERN Setup Start
echo ==============================================

echo [1/4] Installing Backend Dependencies...
cd backend
call npm install

echo [2/4] Installing Frontend Dependencies...
cd ../frontend
call npm install

echo [3/4] Starting Backend (Server) in a new window...
cd ../backend
start cmd /k "echo Starting Backend... && npm run dev"

echo [4/4] Starting Frontend (React) in a new window...
cd ../frontend
start cmd /k "echo Starting Frontend... && npm run dev"

echo ==============================================
echo Setup Complete! 
echo A new window will open for both Backend and Frontend.
echo Wait a few seconds, then open the URL shown in the Frontend window in your browser (usually http://localhost:3000 or http://localhost:5173).
echo ==============================================
pause
