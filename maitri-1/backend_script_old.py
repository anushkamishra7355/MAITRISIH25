# backend_script.py - Simplified version for quick deployment
import random
from typing import Dict, List, Tuple, Optional

# Simplified emotion dataset for quick responses
def load_emotion_dataset():
    """Load the emotion dataset for AI responses"""
    emotion_buckets = {
        "sad": [
            ("I'm feeling really lonely up here.", "I understand that isolation can be challenging. You're doing great by staying connected through our conversations."),
            ("Sometimes I wonder if anyone understands what I'm going through.", "I'm here to listen and understand. Your feelings are completely valid, especially in your unique situation."),
            ("The weight of this mission feels overwhelming sometimes.", "It's completely normal to feel overwhelmed. Remember, you're doing incredible work, and it's okay to acknowledge the challenges.")
        ],
        "happy": [
            ("I'm feeling really good about today's progress!", "That's wonderful to hear! I can sense the positive energy in your message. You're doing great work taking care of your mental health."),
            ("The view from up here never gets old.", "I'm so glad you're feeling this way! It's heartening to see you in such a good space. What do you think contributed to this positive feeling?"),
            ("I feel proud of what we've accomplished.", "That's fantastic! Your emotional awareness and self-care are really showing. Keep up the excellent work!")
        ],
        "angry": [
            ("I'm frustrated with the technical issues we're facing.", "I can hear the frustration in what you're sharing. Technical challenges can be incredibly stressful, especially when you're far from home."),
            ("Sometimes I just want to scream.", "Your feelings are completely valid. It's okay to feel angry - that's a normal human emotion, even for astronauts."),
            ("I'm tired of dealing with these problems.", "I understand your frustration. It sounds like you're carrying a lot right now. Sometimes just acknowledging these feelings can be the first step toward feeling better.")
        ],
        "anxious": [
            ("I'm worried about the mission parameters.", "I can sense you're feeling quite stressed right now. Let's take this one step at a time. Can you tell me what's causing the most pressure?"),
            ("What if something goes wrong?", "I understand the anxiety you're feeling. Remember, you're highly trained and prepared for this mission. Your safety and wellbeing are the top priority."),
            ("I can't stop thinking about potential problems.", "It sounds like your mind is racing with concerns. That's completely understandable given the complexity of your mission.")
        ],
        "neutral": [
            ("I'm doing okay today.", "I'm here to support you in whatever way feels helpful. Sometimes just talking through things can bring clarity."),
            ("Just another day in space.", "I appreciate you sharing that with me. How are you feeling about everything right now?"),
            ("Things are running smoothly.", "That's great to hear! I'm here to help you navigate whatever challenges you're facing. What would be most helpful for you right now?")
        ]
    }
    return emotion_buckets

# Initialize the emotion dataset
EMOTION_DATASET = load_emotion_dataset()

def detect_emotion_from_image(image_data: str) -> str:
    """Simplified emotion detection - returns simulated emotion for now"""
    try:
        # For now, return a random emotion to simulate detection
        emotions = ["happy", "sad", "angry", "anxious", "neutral"]
        return random.choice(emotions)
    except Exception as e:
        print(f"Error in emotion detection: {e}")
        return "neutral"

def react_to_astronaut(detected_emotion: str) -> Tuple[str, str]:
    """Generate astronaut sentence and assistant reply based on detected emotion"""
    emotion_buckets = EMOTION_DATASET
    
    if detected_emotion in emotion_buckets and emotion_buckets[detected_emotion]:
        astronaut_sentence, assistant_reply = random.choice(emotion_buckets[detected_emotion])
        return astronaut_sentence, assistant_reply
    else:
        return "I feel okay.", "I'm here for you."

def get_physical_wellbeing() -> Dict[str, int]:
    """Get simulated physical wellbeing metrics"""
    return {
        "heart_rate": random.randint(60, 100),
        "fatigue": random.randint(0, 10),
        "sleep_quality": random.randint(0, 10)
    }

def chatbot_response(user_input: str, emotion_data: Optional[Dict] = None, image_data: Optional[str] = None) -> Dict:
    """Enhanced chatbot response with emotion detection and context awareness"""
    
    # Detect emotion from image if provided
    detected_emotion = "neutral"
    if image_data:
        detected_emotion = detect_emotion_from_image(image_data)
    
    # Override with provided emotion data if available
    if emotion_data and emotion_data.get('overall'):
        detected_emotion = emotion_data['overall']
    
    # Generate contextual response
    astronaut_sentence, assistant_reply = react_to_astronaut(detected_emotion)
    
    # Get physical wellbeing metrics
    physical_metrics = get_physical_wellbeing()
    
    # Analyze user input sentiment
    sentiment = analyze_sentiment(user_input)
    
    # Generate enhanced response based on context
    enhanced_response = generate_enhanced_response(
        user_input, 
        detected_emotion, 
        sentiment, 
        emotion_data,
        physical_metrics
    )
    
    return {
        "response": enhanced_response,
        "detected_emotion": detected_emotion,
        "sentiment": sentiment,
        "physical_metrics": physical_metrics,
        "astronaut_sentence": astronaut_sentence,
        "assistant_reply": assistant_reply
    }

def analyze_sentiment(user_input: str) -> str:
    """Simple sentiment analysis"""
    lower_input = user_input.lower()
    
    # Critical indicators
    critical_words = ['help', 'emergency', 'panic', 'can\'t', 'overwhelmed', 'crisis', 'suicide', 'hurt']
    if any(word in lower_input for word in critical_words):
        return 'critical'
    
    # Negative indicators
    negative_words = ['sad', 'depressed', 'anxious', 'worried', 'stressed', 'tired', 'lonely', 'scared', 'frustrated']
    if any(word in lower_input for word in negative_words):
        return 'negative'
    
    # Positive indicators
    positive_words = ['happy', 'good', 'great', 'excited', 'confident', 'proud', 'grateful', 'hopeful', 'better']
    if any(word in lower_input for word in positive_words):
        return 'positive'
    
    return 'neutral'

def generate_enhanced_response(
    user_input: str, 
    detected_emotion: str, 
    sentiment: str, 
    emotion_data: Optional[Dict],
    physical_metrics: Dict[str, int]
) -> str:
    """Generate enhanced response based on multiple factors"""
    
    # More contextual and personalized responses
    user_lower = user_input.lower()
    
    # Direct responses to specific user inputs
    if any(word in user_lower for word in ['stress', 'stressed', 'anxiety', 'worried']):
        return f"I can hear that you're feeling stressed about {extract_topic(user_input)}. That's completely normal, especially in your challenging environment. Let's work through this together. What specific aspect is causing you the most concern?"
    
    elif any(word in user_lower for word in ['sad', 'depressed', 'down', 'lonely']):
        return f"I can sense the sadness in your message. It takes courage to acknowledge these feelings, especially when you're so far from home. You're not alone in this. Can you tell me more about what's been weighing on your heart?"
    
    elif any(word in user_lower for word in ['happy', 'good', 'great', 'excited']):
        return f"That's wonderful to hear! I can feel the positive energy in your message. It's heartening to see you in such a good space. What's been contributing to this positive feeling? I'd love to hear more about what's going well for you."
    
    elif any(word in user_lower for word in ['tired', 'exhausted', 'fatigue']):
        return f"I understand you're feeling tired. The demands of space missions can be physically and mentally exhausting. Your body is telling you it needs rest. Have you been able to get adequate sleep? What's been affecting your rest schedule?"
    
    elif any(word in user_lower for word in ['mission', 'work', 'task', 'job']):
        return f"I can see you're thinking about your mission responsibilities. The work you're doing is incredibly important, but it's also okay to take breaks and focus on your wellbeing. How are you balancing your duties with self-care?"
    
    elif any(word in user_lower for word in ['family', 'home', 'earth', 'miss']):
        return f"I can hear the longing for home in your message. Being away from family and Earth is one of the hardest parts of space missions. It's completely natural to miss the people and places you love. How are you staying connected with your loved ones?"
    
    elif any(word in user_lower for word in ['help', 'emergency', 'crisis', 'panic']):
        return f"I'm deeply concerned about your wellbeing right now. Your safety is my top priority. Please know that you're not alone, and there are people who can help you immediately. Would you like me to guide you through some immediate coping strategies?"
    
    # Fallback to emotion-based responses
    else:
        responses = {
            "critical": "I'm deeply concerned about your wellbeing right now. Your safety is my top priority. Let's take this one step at a time and focus on getting you to a safer emotional space.",
            "negative": "I can sense you're going through a difficult time. That's completely understandable given the challenges you're facing. You're doing the right thing by reaching out and talking about it.",
            "positive": "That's wonderful to hear! I can sense the positive energy in your message. You're doing great work taking care of your mental health.",
            "neutral": "I'm here to support you in whatever way feels helpful. Can you tell me more about what's on your mind? I'm listening and here to help."
        }
        
        response_key = sentiment if sentiment in responses else detected_emotion
        if response_key not in responses:
            response_key = "neutral"
        
        return responses[response_key]

def extract_topic(user_input: str) -> str:
    """Extract the main topic from user input"""
    words = user_input.lower().split()
    topics = []
    
    for word in words:
        if word in ['mission', 'work', 'task', 'job', 'space', 'earth', 'family', 'home', 'sleep', 'rest', 'food', 'exercise']:
            topics.append(word)
    
    if topics:
        return topics[0]
    return "things"

