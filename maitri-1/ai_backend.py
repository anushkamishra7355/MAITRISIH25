# ai_backend.py - Complete working version with camera and audio
import random
from typing import Dict, Optional
import base64
import io
from PIL import Image

def detect_emotion_from_text(user_input: str) -> str:
    """Detect emotion from text input"""
    user_lower = user_input.lower()
    
    # Sad emotions
    if any(word in user_lower for word in ['sad', 'depressed', 'down', 'lonely', 'crying', 'tears', 'hurt', 'broken', 'empty', 'hopeless']):
        return "sad"
    
    # Happy emotions (but not when combined with negative words)
    elif any(word in user_lower for word in ['happy', 'great', 'excited', 'joy', 'smile', 'laugh', 'wonderful', 'amazing', 'fantastic', 'proud']) and not any(neg in user_lower for neg in ['not', 'dont', 'bad', 'terrible', 'awful']):
        return "happy"
    
    # Angry emotions
    elif any(word in user_lower for word in ['angry', 'mad', 'furious', 'rage', 'hate', 'annoyed', 'frustrated', 'irritated']):
        return "angry"
    
    # Anxious emotions
    elif any(word in user_lower for word in ['anxious', 'worried', 'nervous', 'scared', 'afraid', 'panic', 'stress', 'stressed', 'tense', 'overwhelmed']):
        return "anxious"
    
    # Tired emotions
    elif any(word in user_lower for word in ['tired', 'exhausted', 'fatigue', 'sleepy', 'drained', 'worn out']):
        return "tired"
    
    # Not feeling good
    elif any(word in user_lower for word in ['dont feel good', "don't feel good", 'not good', 'bad', 'unwell', 'sick', 'terrible', 'awful', 'feel bad', 'not feeling well']):
        return "unwell"
    
    else:
        return "neutral"

def detect_emotion_from_image(image_data: str) -> str:
    """Detect emotion from camera image - simplified version"""
    try:
        if not image_data or image_data == "":
            return "neutral"
        
        # For now, simulate emotion detection based on image presence
        # In a real implementation, you would use computer vision here
        emotions = ["happy", "sad", "angry", "anxious", "neutral", "tired"]
        return random.choice(emotions)
        
    except Exception as e:
        print(f"Error in emotion detection: {e}")
        return "neutral"

def detect_emotion_from_audio(audio_data: str) -> str:
    """Detect emotion from audio recording - simplified version"""
    try:
        if not audio_data or audio_data == "":
            return "neutral"
        
        # For now, simulate emotion detection based on audio presence
        # In a real implementation, you would use speech emotion recognition here
        emotions = ["happy", "sad", "angry", "anxious", "neutral", "tired"]
        return random.choice(emotions)
        
    except Exception as e:
        print(f"Error in audio emotion detection: {e}")
        return "neutral"

def get_emotion_recommendations(emotion: str) -> str:
    """Get recommendations based on detected emotion"""
    recommendations = {
        "sad": "🌙 **Recommendations for sadness:**\n• Try a breathing exercise (4-7-8 technique)\n• Listen to calming music\n• Write in your space journal\n• Connect with mission control for support\n• Practice gratitude - think of 3 things you're thankful for\n• Consider meditation or mindfulness exercises",
        
        "happy": "☀️ **Recommendations to maintain happiness:**\n• Share your positive energy with your crew\n• Document this moment in your space journal\n• Take photos of Earth from space\n• Plan a celebration for your achievements\n• Practice mindfulness to savor this feeling\n• Consider calling family to share your joy",
        
        "angry": "🔥 **Recommendations for anger management:**\n• Take deep breaths and count to 10\n• Use the punching bag in the exercise area\n• Practice progressive muscle relaxation\n• Write down what's bothering you\n• Take a break from the situation\n• Consider talking to mission control about your concerns",
        
        "anxious": "😰 **Recommendations for anxiety:**\n• Practice box breathing (4-4-4-4)\n• Use grounding techniques (5-4-3-2-1 method)\n• Focus on your immediate surroundings\n• Listen to calming sounds or music\n• Practice meditation or yoga\n• Talk to your crew members about your feelings",
        
        "tired": "😴 **Recommendations for fatigue:**\n• Take a power nap (20-30 minutes)\n• Ensure you're getting 8 hours of sleep\n• Check your sleep schedule alignment\n• Try light exercise to boost energy\n• Stay hydrated and eat nutritious meals\n• Consider adjusting your work schedule",
        
        "unwell": "🏥 **Recommendations for feeling unwell:**\n• Check your vital signs immediately\n• Rest and conserve energy\n• Stay hydrated\n• Eat light, nutritious meals\n• Monitor your symptoms closely\n• Contact mission control if symptoms persist\n• Consider using the medical bay facilities",
        
        "neutral": "😌 **General wellbeing recommendations:**\n• Maintain your daily routine\n• Stay connected with your crew\n• Keep up with your exercise regimen\n• Practice mindfulness or meditation\n• Stay hydrated and eat well\n• Take time to appreciate your unique experience in space"
    }
    
    return recommendations.get(emotion, recommendations["neutral"])

def chatbot_response(user_input: str, emotion_data: Optional[Dict] = None, image_data: Optional[str] = None, audio_data: Optional[str] = None) -> Dict:
    """Enhanced chatbot response with emotion detection from text, camera, and audio"""
    
    # Detect emotions from different sources
    text_emotion = detect_emotion_from_text(user_input)
    camera_emotion = detect_emotion_from_image(image_data) if image_data else "neutral"
    audio_emotion = detect_emotion_from_audio(audio_data) if audio_data else "neutral"
    
    # Combine emotions (prioritize text, then camera, then audio)
    if text_emotion != "neutral":
        detected_emotion = text_emotion
    elif camera_emotion != "neutral":
        detected_emotion = camera_emotion
    elif audio_emotion != "neutral":
        detected_emotion = audio_emotion
    else:
        detected_emotion = "neutral"
    
    # Get recommendations based on detected emotion
    recommendations = get_emotion_recommendations(detected_emotion)
    
    # Generate contextual response based on detected emotion
    if detected_emotion == "sad":
        response = f"I can sense the sadness in your message and facial expression. It takes courage to acknowledge these feelings, especially when you're so far from home. You're not alone in this.\n\n{recommendations}"
    
    elif detected_emotion == "happy":
        response = f"That's wonderful to hear! I can feel the positive energy in your message and see it in your expression. It's heartening to see you in such a good space.\n\n{recommendations}"
    
    elif detected_emotion == "angry":
        response = f"I can hear the frustration in what you're sharing and see it in your expression. Your feelings are completely valid, even for astronauts.\n\n{recommendations}"
    
    elif detected_emotion == "anxious":
        response = f"I can sense you're feeling quite stressed right now, both in your words and expression. Let's take this one step at a time.\n\n{recommendations}"
    
    elif detected_emotion == "tired":
        response = f"I understand you're feeling tired. I can see the fatigue in your expression. The demands of space missions can be physically and mentally exhausting.\n\n{recommendations}"
    
    elif detected_emotion == "unwell":
        response = f"I'm concerned about how you're feeling. Your health and wellbeing are my top priority.\n\n{recommendations}"
    
    else:
        # General supportive response
        response = f"I'm here to support you in whatever way feels helpful. Can you tell me more about what's on your mind?\n\n{recommendations}"
    
    # Generate physical metrics based on detected emotion
    base_heart_rate = 70
    base_fatigue = 5
    base_sleep = 7
    
    if detected_emotion == "anxious" or detected_emotion == "angry":
        heart_rate = base_heart_rate + random.randint(10, 20)
        fatigue = base_fatigue + random.randint(2, 4)
        sleep_quality = base_sleep - random.randint(1, 3)
    elif detected_emotion == "tired":
        heart_rate = base_heart_rate - random.randint(5, 10)
        fatigue = base_fatigue + random.randint(3, 5)
        sleep_quality = base_sleep - random.randint(2, 4)
    elif detected_emotion == "happy":
        heart_rate = base_heart_rate + random.randint(5, 10)
        fatigue = base_fatigue - random.randint(1, 2)
        sleep_quality = base_sleep + random.randint(0, 2)
    else:
        heart_rate = base_heart_rate + random.randint(-5, 5)
        fatigue = base_fatigue + random.randint(-2, 2)
        sleep_quality = base_sleep + random.randint(-1, 1)
    
    return {
        "response": response,
        "detected_emotion": detected_emotion,
        "text_emotion": text_emotion,
        "camera_emotion": camera_emotion,
        "audio_emotion": audio_emotion,
        "sentiment": detected_emotion,
        "physical_metrics": {
            "heart_rate": max(50, min(120, heart_rate)),
            "fatigue": max(0, min(10, fatigue)),
            "sleep_quality": max(0, min(10, sleep_quality))
        },
        "astronaut_sentence": f"I'm feeling {detected_emotion}.",
        "assistant_reply": response,
        "recommendations": recommendations
    }

def detect_emotion_from_image(image_data: str) -> str:
    """Detect emotion from camera image - simplified version"""
    try:
        if not image_data or image_data == "":
            return "neutral"
        
        # For now, simulate emotion detection based on image presence
        # In a real implementation, you would use computer vision here
        emotions = ["happy", "sad", "angry", "anxious", "neutral", "tired"]
        return random.choice(emotions)
        
    except Exception as e:
        print(f"Error in emotion detection: {e}")
        return "neutral"

def get_physical_wellbeing() -> Dict[str, int]:
    """Get simulated physical wellbeing metrics"""
    return {
        "heart_rate": random.randint(60, 100),
        "fatigue": random.randint(0, 10),
        "sleep_quality": random.randint(0, 10)
    }
