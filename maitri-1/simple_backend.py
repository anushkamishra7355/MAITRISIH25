#!/usr/bin/env python3
"""
Ultra-simple backend that WILL work
"""
from http.server import HTTPServer, BaseHTTPRequestHandler
import json
import urllib.parse
import random

class SimpleHandler(BaseHTTPRequestHandler):
    def do_OPTIONS(self):
        """Handle CORS preflight"""
        self.send_response(200)
        self.send_header('Access-Control-Allow-Origin', '*')
        self.send_header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
        self.send_header('Access-Control-Allow-Headers', 'Content-Type')
        self.end_headers()
    
    def do_GET(self):
        """Handle GET requests"""
        if self.path == '/api/health':
            self.send_response(200)
            self.send_header('Content-Type', 'application/json')
            self.send_header('Access-Control-Allow-Origin', '*')
            self.end_headers()
            response = {"status": "healthy", "service": "maitri-ai", "message": "Backend is working!"}
            self.wfile.write(json.dumps(response).encode())
        else:
            self.send_error(404)
    
    def do_POST(self):
        """Handle POST requests"""
        if self.path == '/api/emotion-detection':
            content_length = int(self.headers['Content-Length'])
            post_data = self.rfile.read(content_length)
            
            try:
                data = json.loads(post_data.decode('utf-8'))
                image_data = data.get('image_data', '')
                
                # Simulate emotion detection from camera
                emotions = ["happy", "sad", "angry", "anxious", "neutral", "tired"]
                detected_emotion = random.choice(emotions)
                
                response_data = {
                    "detected_emotion": detected_emotion,
                    "confidence": random.uniform(0.7, 0.95)
                }
                
                self.send_response(200)
                self.send_header('Content-Type', 'application/json')
                self.send_header('Access-Control-Allow-Origin', '*')
                self.end_headers()
                self.wfile.write(json.dumps(response_data).encode())
                
            except Exception as e:
                self.send_error(500, f"Error: {str(e)}")
        
        elif self.path == '/api/chat':
            content_length = int(self.headers['Content-Length'])
            post_data = self.rfile.read(content_length)
            
            try:
                data = json.loads(post_data.decode('utf-8'))
                user_input = data.get('user_input', '')
                
                # Enhanced emotion detection
                emotion = "neutral"
                user_lower = user_input.lower()
                
                if any(word in user_lower for word in ['sad', 'depressed', 'down', 'lonely', 'miss', 'family', 'homesick', 'crying', 'tears']):
                    emotion = "sad"
                elif any(word in user_lower for word in ['happy', 'good', 'great', 'excited', 'wonderful', 'amazing']):
                    emotion = "happy"
                elif any(word in user_lower for word in ['angry', 'mad', 'frustrated', 'annoyed', 'irritated']):
                    emotion = "angry"
                elif any(word in user_lower for word in ['anxious', 'worried', 'nervous', 'scared', 'afraid', 'panic']):
                    emotion = "anxious"
                elif any(word in user_lower for word in ['tired', 'exhausted', 'drained', 'sleepy']):
                    emotion = "tired"
                
                # Generate specific responses based on emotion
                responses = {
                    "sad": "I can feel the sadness in your words, especially when you mention missing your family. That's completely understandable - being away from loved ones is one of the hardest parts of any journey. You're not alone in this feeling. Let's work through this together.",
                    "happy": "That's wonderful! I'm so glad you're feeling happy. Keep spreading that positive energy! Your joy is contagious and it's beautiful to see.",
                    "angry": "I can hear the frustration in your message. Let's work through this together. Try counting to 10 and taking deep breaths. Sometimes anger is just sadness in disguise.",
                    "anxious": "I can sense you're feeling anxious. Let's take this one step at a time. Try the 4-7-8 breathing technique: breathe in for 4, hold for 7, out for 8. You're safe here.",
                    "tired": "I can tell you're feeling exhausted. Rest is so important for your wellbeing. Try to take some time for yourself and get the rest you need.",
                    "neutral": "Thank you for sharing. I'm here to listen and support you. How can I help you today?"
                }
                
                response_text = responses.get(emotion, responses["neutral"])
                
                response_data = {
                    "response": response_text,
                    "detected_emotion": emotion,
                    "text_emotion": emotion,
                    "camera_emotion": "neutral",
                    "audio_emotion": "neutral",
                    "sentiment": emotion,
                    "physical_metrics": {
                        "heart_rate": random.randint(60, 100),
                        "fatigue": random.randint(0, 10),
                        "sleep_quality": random.randint(0, 10)
                    },
                    "astronaut_sentence": f"I'm feeling {emotion}.",
                    "assistant_reply": response_text,
                    "recommendations": self.get_recommendations(emotion)
                }
                
                self.send_response(200)
                self.send_header('Content-Type', 'application/json')
                self.send_header('Access-Control-Allow-Origin', '*')
                self.end_headers()
                self.wfile.write(json.dumps(response_data).encode())
                
            except Exception as e:
                self.send_error(500, f"Error: {str(e)}")
        else:
            self.send_error(404)
    
    def get_recommendations(self, emotion):
        """Get specific recommendations based on emotion"""
        recommendations = {
            "sad": "🌙 For sadness: Try calling your family, write in a journal, listen to uplifting music, practice gratitude, or do a breathing exercise.",
            "happy": "☀️ For happiness: Share your joy with others, do something creative, help someone else, or plan something fun!",
            "angry": "🔥 For anger: Take deep breaths, go for a walk, write down your feelings, or try progressive muscle relaxation.",
            "anxious": "🌊 For anxiety: Try the 4-7-8 breathing technique, practice mindfulness, make a to-do list, or use grounding techniques.",
            "tired": "😴 For tiredness: Get some rest, take a short nap, do gentle stretching, or try a power nap.",
            "neutral": "💙 For general wellbeing: Take time for self-care, connect with others, or try something new today."
        }
        return recommendations.get(emotion, recommendations["neutral"])
    
    def log_message(self, format, *args):
        """Reduce logging noise"""
        pass

def run_server(port=8000):
    server_address = ('', port)
    httpd = HTTPServer(server_address, SimpleHandler)
    print(f"🚀 Simple Backend running on http://localhost:{port}")
    print(f"✅ Health check: http://localhost:{port}/api/health")
    print(f"✅ Chat endpoint: http://localhost:{port}/api/chat")
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\n👋 Shutting down...")
        httpd.shutdown()

if __name__ == '__main__':
    run_server()
