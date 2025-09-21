# Maitri AI Mental Health Assistant

A comprehensive mental health support system designed for astronauts and space missions, featuring AI-powered emotional analysis, real-time monitoring, and personalized support.

## 🌟 Features

- **AI-Powered Chat Interface**: Intelligent conversation with emotion-aware responses
- **Real-time Emotion Detection**: Facial expression analysis using DeepFace and OpenCV
- **Mental Health Assessment**: Comprehensive psychological evaluation tools
- **Session Management**: Track and analyze mental health sessions over time
- **Emergency Support**: Quick access to crisis intervention resources
- **Offline Capability**: Works without internet connection for space missions
- **Responsive Design**: Optimized for various screen sizes and devices
- **Backend Integration**: FastAPI server with advanced AI processing

## 🛠 Technology Stack

- **Frontend**: React, TypeScript, Tailwind CSS, Radix UI
- **Backend**: FastAPI, Python, DeepFace, OpenCV
- **AI/ML**: Emotion detection, sentiment analysis, contextual responses
- **Storage**: Local storage with offline capabilities

## 🚀 Quick Start

### Option 1: Start Everything at Once
```bash
./start_app.sh
```
This will start both backend and frontend servers automatically.

### Option 2: Start Servers Individually

**Backend Server:**
```bash
./start_backend.sh
```
- Runs on: http://localhost:8000
- API Docs: http://localhost:8000/docs
- Health Check: http://localhost:8000/api/health

**Frontend Server:**
```bash
./start_frontend.sh
```
- Runs on: http://localhost:3000
- Mobile responsive design

## 📋 Prerequisites

- **Node.js 16+** and npm
- **Python 3.8+** and pip
- **Modern web browser** with camera access
- **Camera permissions** for emotion detection

## 🔧 Manual Installation

### Backend Setup
```bash
# Create virtual environment
python3 -m venv venv
source venv/bin/activate

# Install dependencies
pip install -r requirements.txt

# Start server
python main.py
```

### Frontend Setup
```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

## 🎯 API Endpoints

### Chat Endpoints
- `POST /api/chat` - Enhanced chat with emotion detection
- `GET /api/chat/simple` - Simple chat for backward compatibility

### Emotion Detection
- `POST /api/emotion-detection` - Detect emotion from image data

### Health & Metrics
- `GET /api/health` - Backend health check
- `GET /api/physical-metrics` - Physical wellbeing metrics

## 💡 Usage Guide

1. **Start the Application**: Run `./start_app.sh` or start servers individually
2. **Complete Assessment**: Fill out the initial mental health assessment
3. **Chat with AI**: Start a conversation with the MAITRI AI companion
4. **Enable Camera**: Turn on camera for real-time emotion detection
5. **Review Sessions**: Check session summaries and progress over time

## 🔄 Backend-Frontend Integration

The application features seamless integration between the React frontend and FastAPI backend:

- **Real-time Communication**: Frontend sends chat messages and emotion data to backend
- **AI Processing**: Backend processes emotions using DeepFace and generates contextual responses
- **Fallback Mode**: Frontend gracefully handles backend unavailability
- **Error Handling**: Comprehensive error handling with user-friendly messages

## 🎨 Key Components

### Frontend Components
- `ChatSession.tsx` - Main chat interface with API integration
- `MentalHealthAssessment.tsx` - Initial assessment form
- `ComprehensiveHealthDashboard.tsx` - Health monitoring dashboard
- `apiService.ts` - API communication service

### Backend Services
- `main.py` - FastAPI server with endpoints
- `backend_script.py` - AI logic and emotion detection
- `requirements.txt` - Python dependencies

## 🔍 Development Features

- **Hot Reload**: Both frontend and backend support hot reloading
- **API Documentation**: Interactive API docs at `/docs`
- **Error Boundaries**: React error boundaries for graceful error handling
- **TypeScript**: Full type safety across the application
- **Responsive Design**: Mobile-first design approach

## 🚨 Troubleshooting

### Backend Issues
- Ensure Python 3.8+ is installed
- Check that all dependencies are installed: `pip install -r requirements.txt`
- Verify port 8000 is available
- Check camera permissions for emotion detection

### Frontend Issues
- Ensure Node.js 16+ is installed
- Clear npm cache: `npm cache clean --force`
- Delete `node_modules` and reinstall: `rm -rf node_modules && npm install`
- Check that port 3000 is available

### Integration Issues
- Verify backend is running: `curl http://localhost:8000/api/health`
- Check browser console for API errors
- Ensure CORS is properly configured
- Check network connectivity

## 📱 Mobile Support

The application is fully responsive and works on:
- Desktop browsers
- Mobile browsers
- Tablet devices
- Progressive Web App (PWA) capabilities

## 🔒 Privacy & Security

- **Local Processing**: Emotion detection runs locally when possible
- **No Data Collection**: No personal data is stored externally
- **Secure Communication**: HTTPS-ready for production deployment
- **Offline Mode**: Full functionality without internet connection

## 🤝 Contributing

This project is designed for space mission mental health support. Contributions should focus on:
- Improving emotion detection accuracy
- Enhancing offline capabilities
- Optimizing for resource-constrained environments
- Adding new therapeutic techniques
- Improving API performance

## 📄 License

This project is part of the MAITRI space mission initiative.

## 🆘 Support

For issues or questions:
1. Check the troubleshooting section above
2. Review the API documentation at `/docs`
3. Check the browser console for error messages
4. Ensure all prerequisites are met