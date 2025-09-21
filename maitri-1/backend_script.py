# backend_script.py - Working version
import random
from typing import Dict, Optional

def chatbot_response(user_input: str, emotion_data: Optional[Dict] = None, image_data: Optional[str] = None) -> Dict:
    """Enhanced chatbot response with contextual awareness"""
    
    user_lower = user_input.lower()
    
    # Direct contextual responses based on keywords
    if any(word in user_lower for word in ['stress', 'stressed', 'anxiety', 'worried']):
        response = "I can hear that you're feeling stressed. That's completely normal, especially in your challenging environment. Let's work through this together. What specific aspect is causing you the most concern?"
    
    elif any(word in user_lower for word in ['sad', 'depressed', 'down', 'lonely']):
        response = "I can sense the sadness in your message. It takes courage to acknowledge these feelings, especially when you're so far from home. You're not alone in this. Can you tell me more about what's been weighing on your heart?"
    
    elif any(word in user_lower for word in ['happy', 'good', 'great', 'excited']):
        response = "That's wonderful to hear! I can feel the positive energy in your message. It's heartening to see you in such a good space. What's been contributing to this positive feeling?"
    
    elif any(word in user_lower for word in ['tired', 'exhausted', 'fatigue']):
        response = "I understand you're feeling tired. The demands of space missions can be physically and mentally exhausting. Your body is telling you it needs rest. Have you been able to get adequate sleep?"
    
    elif any(word in user_lower for word in ['mission', 'work', 'task', 'job']):
        response = "I can see you're thinking about your mission responsibilities. The work you're doing is incredibly important, but it's also okay to take breaks and focus on your wellbeing. How are you balancing your duties with self-care?"
    
    elif any(word in user_lower for word in ['family', 'home', 'earth', 'miss']):
        response = "I can hear the longing for home in your message. Being away from family and Earth is one of the hardest parts of space missions. It's completely natural to miss the people and places you love. How are you staying connected with your loved ones?"
    
    elif any(word in user_lower for word in ['help', 'emergency', 'crisis', 'panic']):
        response = "I'm deeply concerned about your wellbeing right now. Your safety is my top priority. Please know that you're not alone, and there are people who can help you immediately. Would you like me to guide you through some immediate coping strategies?"
    
    elif any(word in user_lower for word in ['space', 'astronaut', 'orbit']):
        response = "Being in space must be both incredible and challenging. How are you adapting to the unique environment? What aspects of space life are you finding most interesting or difficult?"
    
    elif any(word in user_lower for word in ['sleep', 'rest', 'bed']):
        response = "Sleep is crucial for your wellbeing and mission success. How has your sleep schedule been? Are you finding it difficult to rest in the space environment?"
    
    elif any(word in user_lower for word in ['food', 'eat', 'meal']):
        response = "Nutrition is so important for maintaining your energy and health in space. How are you finding the food situation? Are you able to maintain a good eating schedule?"
    
    else:
        # General supportive response
        response = "I'm here to support you in whatever way feels helpful. Can you tell me more about what's on your mind? I'm listening and here to help."
    
    return {
        "response": response,
        "detected_emotion": "neutral",
        "sentiment": "neutral",
        "physical_metrics": {
            "heart_rate": random.randint(60, 100),
            "fatigue": random.randint(0, 10),
            "sleep_quality": random.randint(0, 10)
        },
        "astronaut_sentence": "I'm here to listen.",
        "assistant_reply": response
    }

def detect_emotion_from_image(image_data: str) -> str:
    """Simplified emotion detection"""
    return "neutral"

def get_physical_wellbeing() -> Dict[str, int]:
    """Get simulated physical wellbeing metrics"""
    return {
        "heart_rate": random.randint(60, 100),
        "fatigue": random.randint(0, 10),
        "sleep_quality": random.randint(0, 10)
    }