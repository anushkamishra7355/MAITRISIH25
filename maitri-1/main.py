from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import Response
from pydantic import BaseModel
from typing import Optional, Dict, Any
from ai_backend import chatbot_response, detect_emotion_from_image, get_physical_wellbeing
import uvicorn
import time

app = FastAPI(title="Maitri AI Mental Health Assistant", version="1.0.0")

# CORS configuration - allow specific origins
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=False,
    allow_methods=["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allow_headers=["*"],
    expose_headers=["*"],
)

# Pydantic models for request/response
class ChatRequest(BaseModel):
    user_input: str
    emotion_data: Optional[Dict[str, Any]] = None
    image_data: Optional[str] = None
    audio_data: Optional[str] = None

class ChatResponse(BaseModel):
    response: str
    detected_emotion: str
    text_emotion: str
    camera_emotion: str
    audio_emotion: str
    sentiment: str
    physical_metrics: Dict[str, int]
    astronaut_sentence: str
    assistant_reply: str
    recommendations: str

class EmotionDetectionRequest(BaseModel):
    image_data: str

class EmotionDetectionResponse(BaseModel):
    detected_emotion: str
    confidence: Optional[float] = None

class PhysicalMetricsResponse(BaseModel):
    heart_rate: int
    fatigue: int
    sleep_quality: int

@app.get("/")
def root():
    return {"message": "Maitri AI Mental Health Assistant API", "status": "running"}

@app.get("/api/health")
def health_check():
    return {
        "status": "healthy", 
        "service": "maitri-ai",
        "features": {
            "text_emotion_detection": True,
            "camera_emotion_detection": True,
            "audio_emotion_detection": True,
            "ai_chat_responses": True,
            "emotion_recommendations": True,
            "physical_metrics": True,
            "auto_scan_camera": True,
            "speech_to_text": True
        },
        "version": "1.0.0"
    }

@app.options("/api/health")
def health_check_options():
    return Response(status_code=200)

@app.options("/api/chat")
def chat_options():
    return Response(status_code=200)

@app.options("/api/emotion-detection")
def emotion_detection_options():
    return Response(status_code=200)

@app.options("/api/physical-metrics")
def physical_metrics_options():
    return Response(status_code=200)

# Global OPTIONS handler for any path
@app.options("/{path:path}")
def global_options(path: str):
    return Response(status_code=200)

@app.post("/api/chat", response_model=ChatResponse)
def chat(request: ChatRequest):
    """Enhanced chat endpoint with emotion detection and context awareness"""
    start_time = time.time()
    try:
        result = chatbot_response(
            user_input=request.user_input,
            emotion_data=request.emotion_data,
            image_data=request.image_data,
            audio_data=request.audio_data
        )
        response_time = time.time() - start_time
        print(f"Chat response generated in {response_time:.2f}s")
        return ChatResponse(**result)
    except Exception as e:
        print(f"Chat error: {str(e)}")
        raise HTTPException(status_code=500, detail=f"Error processing chat request: {str(e)}")

@app.post("/api/emotion-detection", response_model=EmotionDetectionResponse)
def detect_emotion(request: EmotionDetectionRequest):
    """Detect emotion from image data"""
    try:
        detected_emotion = detect_emotion_from_image(request.image_data)
        return EmotionDetectionResponse(detected_emotion=detected_emotion)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error detecting emotion: {str(e)}")

@app.get("/api/physical-metrics", response_model=PhysicalMetricsResponse)
def get_physical_metrics():
    """Get current physical wellbeing metrics"""
    try:
        metrics = get_physical_wellbeing()
        return PhysicalMetricsResponse(**metrics)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error getting physical metrics: {str(e)}")

@app.get("/api/chat/simple")
def simple_chat(user_input: str):
    """Simple chat endpoint for backward compatibility"""
    try:
        result = chatbot_response(user_input)
        return {"response": result["response"]}
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error processing chat request: {str(e)}")

if __name__ == "__main__":
    uvicorn.run(app, host="0.0.0.0", port=8000)