#!/bin/bash

# Maitri AI Integration Test Script
# This script tests the backend-frontend integration

echo "🧪 Testing Maitri AI Integration..."

# Test backend health
echo "🔍 Testing backend health..."
if curl -s http://localhost:8000/api/health > /dev/null; then
    echo "✅ Backend is running"
else
    echo "❌ Backend is not running. Please start it with: ./start_backend.sh"
    exit 1
fi

# Test simple chat endpoint
echo "💬 Testing chat endpoint..."
RESPONSE=$(curl -s -X GET "http://localhost:8000/api/chat/simple?user_input=Hello")
if echo "$RESPONSE" | grep -q "response"; then
    echo "✅ Chat endpoint is working"
    echo "   Response: $(echo $RESPONSE | jq -r '.response' 2>/dev/null || echo 'Response received')"
else
    echo "❌ Chat endpoint failed"
    echo "   Response: $RESPONSE"
fi

# Test enhanced chat endpoint
echo "🤖 Testing enhanced chat endpoint..."
ENHANCED_RESPONSE=$(curl -s -X POST "http://localhost:8000/api/chat" \
    -H "Content-Type: application/json" \
    -d '{"user_input": "I am feeling stressed today"}')

if echo "$ENHANCED_RESPONSE" | grep -q "response"; then
    echo "✅ Enhanced chat endpoint is working"
    echo "   Detected emotion: $(echo $ENHANCED_RESPONSE | jq -r '.detected_emotion' 2>/dev/null || echo 'N/A')"
else
    echo "❌ Enhanced chat endpoint failed"
    echo "   Response: $ENHANCED_RESPONSE"
fi

# Test physical metrics endpoint
echo "📊 Testing physical metrics endpoint..."
METRICS_RESPONSE=$(curl -s http://localhost:8000/api/physical-metrics)
if echo "$METRICS_RESPONSE" | grep -q "heart_rate"; then
    echo "✅ Physical metrics endpoint is working"
    echo "   Heart rate: $(echo $METRICS_RESPONSE | jq -r '.heart_rate' 2>/dev/null || echo 'N/A')"
else
    echo "❌ Physical metrics endpoint failed"
    echo "   Response: $METRICS_RESPONSE"
fi

# Test frontend accessibility
echo "🌐 Testing frontend accessibility..."
if curl -s http://localhost:3000 > /dev/null; then
    echo "✅ Frontend is accessible"
else
    echo "⚠️  Frontend is not accessible. Please start it with: ./start_frontend.sh"
fi

echo ""
echo "🎉 Integration test completed!"
echo "📚 For more details, visit:"
echo "   - Frontend: http://localhost:3000"
echo "   - Backend API: http://localhost:8000"
echo "   - API Docs: http://localhost:8000/docs"
