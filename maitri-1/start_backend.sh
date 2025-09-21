#!/bin/bash

# Maitri AI Mental Health Assistant - Backend Startup Script
# This script sets up and starts the FastAPI backend server

echo "🚀 Starting Maitri AI Backend Server..."

# Check if Python is installed
if ! command -v python3 &> /dev/null; then
    echo "❌ Python3 is not installed. Please install Python 3.8 or higher."
    exit 1
fi

# Check if pip is installed
if ! command -v pip3 &> /dev/null; then
    echo "❌ pip3 is not installed. Please install pip3."
    exit 1
fi

# Create virtual environment if it doesn't exist
if [ ! -d "venv" ]; then
    echo "📦 Creating virtual environment..."
    python3 -m venv venv
fi

# Activate virtual environment
echo "🔧 Activating virtual environment..."
source venv/bin/activate

# Install dependencies
echo "📥 Installing dependencies..."
pip install -r requirements.txt

# Check if all required packages are installed
echo "🔍 Verifying installation..."
python3 -c "
import fastapi, uvicorn, cv2, deepface, numpy, pandas, PIL
print('✅ All required packages are installed')
"

if [ $? -ne 0 ]; then
    echo "❌ Some packages failed to install. Please check the error messages above."
    exit 1
fi

# Start the server
echo "🌟 Starting FastAPI server on http://localhost:8000"
echo "📚 API documentation available at http://localhost:8000/docs"
echo "🔍 Health check available at http://localhost:8000/api/health"
echo ""
echo "Press Ctrl+C to stop the server"
echo ""

python3 main.py
