#!/usr/bin/env bash

# RentEase - One-Click Launcher for Backend and Frontend

echo "=========================================================="
echo " Starting RentEase - Furniture & Appliance Rental Platform "
echo "=========================================================="

DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" >/dev/null 2>&1 && pwd )"
cd "$DIR"

echo "Checking dependencies..."
if [ ! -d "backend/node_modules" ]; then
  echo "Installing backend dependencies..."
  cd backend && npm install && cd ..
fi

if [ ! -d "frontend/node_modules" ]; then
  echo "Installing frontend dependencies..."
  cd frontend && npm install && cd ..
fi

echo "Starting Backend API (Port 5001) & Frontend (Port 5173)..."
npm start
