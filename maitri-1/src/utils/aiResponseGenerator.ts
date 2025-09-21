import { EmotionData } from '../types';
import { MentalHealthAssessment } from '../types/session';
import { lightweightLLM } from './lightweightLLM';

interface ConversationContext {
  currentEmotion: EmotionData;
  assessmentData?: MentalHealthAssessment;
  messageHistory: string[];
  sessionDuration: number;
  userStressLevel: number;
}

export class AIResponseGenerator {
  private static instance: AIResponseGenerator;
  private conversationMemory: Map<string, any> = new Map();

  static getInstance(): AIResponseGenerator {
    if (!AIResponseGenerator.instance) {
      AIResponseGenerator.instance = new AIResponseGenerator();
    }
    return AIResponseGenerator.instance;
  }

  generateResponse(userMessage: string, context: ConversationContext): string {
    const { currentEmotion, assessmentData, messageHistory, sessionDuration, userStressLevel } = context;
    
    // Use the lightweight LLM for response generation
    const response = lightweightLLM.generateResponse(userMessage, {
      currentEmotion,
      messageHistory,
      sessionDuration,
      userStressLevel,
      assessmentData
    });

    // Update conversation memory
    this.updateConversationMemory(userMessage, response, currentEmotion);

    return response;
  }

  private analyzeMessageSentiment(message: string): 'positive' | 'neutral' | 'negative' | 'critical' {
    const lowerMessage = message.toLowerCase();
    
    // Critical indicators
    const criticalWords = ['help', 'emergency', 'panic', 'can\'t', 'overwhelmed', 'crisis', 'suicide', 'hurt'];
    if (criticalWords.some(word => lowerMessage.includes(word))) {
      return 'critical';
    }

    // Negative indicators
    const negativeWords = ['sad', 'depressed', 'anxious', 'worried', 'stressed', 'tired', 'lonely', 'scared', 'frustrated'];
    if (negativeWords.some(word => lowerMessage.includes(word))) {
      return 'negative';
    }

    // Positive indicators
    const positiveWords = ['happy', 'good', 'great', 'excited', 'confident', 'proud', 'grateful', 'hopeful', 'better'];
    if (positiveWords.some(word => lowerMessage.includes(word))) {
      return 'positive';
    }

    return 'neutral';
  }

  private determineResponseStrategy(
    emotion: EmotionData, 
    sentiment: string, 
    stressLevel: number
  ): 'supportive' | 'intervention' | 'celebration' | 'guidance' | 'emergency' {
    
    // Emergency response
    if (emotion.overall === 'critical' || sentiment === 'critical' || stressLevel > 80) {
      return 'emergency';
    }

    // Intervention needed
    if (emotion.overall === 'negative' || sentiment === 'negative' || stressLevel > 60) {
      return 'intervention';
    }

    // Celebration for positive progress
    if (emotion.overall === 'positive' || sentiment === 'positive') {
      return 'celebration';
    }

    // General guidance
    if (emotion.overall === 'neutral' || sentiment === 'neutral') {
      return 'guidance';
    }

    return 'supportive';
  }

  private generateContextualResponse(
    userMessage: string,
    strategy: string,
    emotion: EmotionData,
    assessmentData?: MentalHealthAssessment,
    messageHistory: string[] = [],
    sessionDuration: number = 0
  ): string {
    
    const responses = {
      emergency: [
        "I can see you're going through a very difficult time right now. Your safety and wellbeing are my top priority. Let's take this one step at a time.",
        "I'm here with you, and I want to help you through this. Can you tell me what's making you feel this way? I'm listening.",
        "I understand this feels overwhelming. Remember, you're not alone in this. Let's work together to find some calm right now.",
        "Your feelings are valid, and I'm glad you're reaching out. Let's focus on getting you to a safer emotional space first."
      ],
      
      intervention: [
        "I can sense you're struggling right now. That's completely understandable given the challenges of space missions. You're doing the right thing by talking about it.",
        "It sounds like you're carrying a lot right now. Sometimes just acknowledging these feelings can be the first step toward feeling better.",
        "I hear the stress and difficulty in what you're sharing. Remember, even astronauts need support, and reaching out shows strength.",
        "Your feelings are important, and I'm here to listen. What would help you feel a little more grounded right now?"
      ],
      
      celebration: [
        "That's wonderful to hear! I can sense the positive energy in your message. You're doing great work taking care of your mental health.",
        "I'm so glad you're feeling this way! It's heartening to see you in such a good space. What do you think contributed to this positive feeling?",
        "That's fantastic! Your emotional awareness and self-care are really showing. Keep up the excellent work!",
        "I love hearing about your progress! These positive moments are so important for maintaining wellbeing during long missions."
      ],
      
      guidance: [
        "I'm here to support you in whatever way feels helpful. Sometimes just talking through things can bring clarity.",
        "That's an interesting perspective. Can you tell me more about what's on your mind? I'm listening and here to help.",
        "I appreciate you sharing that with me. How are you feeling about everything right now?",
        "I'm here to help you navigate whatever challenges you're facing. What would be most helpful for you right now?"
      ],
      
      supportive: [
        "I'm here with you, and I want to understand what you're experiencing. Take your time, and know that I'm listening.",
        "Thank you for trusting me with your thoughts and feelings. I'm here to support you through this.",
        "I can hear that this is important to you. I'm here to help in whatever way feels right for you.",
        "Your wellbeing matters to me. Let's work together to find what helps you feel more balanced."
      ]
    };

    // Get base responses for the strategy
    const strategyResponses = responses[strategy as keyof typeof responses];
    let baseResponse = strategyResponses[Math.floor(Math.random() * strategyResponses.length)];

    // Add contextual elements based on emotion data
    if (emotion.voice.stress > 70) {
      baseResponse += " I notice your stress levels are quite high right now. Would you like to try a breathing exercise together?";
    } else if (emotion.facial.happiness > 60) {
      baseResponse += " I can sense some positive energy in your message, which is wonderful to see!";
    }

    // Add space mission context
    if (assessmentData) {
      if (assessmentData.workload > 80) {
        baseResponse += " I know mission workload can be intense. Remember to take breaks when you can.";
      }
      if (assessmentData.socialConnection < 40) {
        baseResponse += " I understand that isolation can be challenging. You're doing great by staying connected through our conversations.";
      }
    }

    // Add session duration context
    if (sessionDuration > 30) {
      baseResponse += " I appreciate you taking this time to focus on your mental health. It's an important part of mission success.";
    }

    return baseResponse;
  }

  private updateConversationMemory(userMessage: string, response: string, emotion: EmotionData): void {
    const sessionId = 'current';
    if (!this.conversationMemory.has(sessionId)) {
      this.conversationMemory.set(sessionId, {
        messages: [],
        emotions: [],
        patterns: []
      });
    }

    const session = this.conversationMemory.get(sessionId);
    session.messages.push({ user: userMessage, ai: response, timestamp: new Date() });
    session.emotions.push(emotion);
    
    // Keep only last 10 interactions
    if (session.messages.length > 10) {
      session.messages = session.messages.slice(-10);
      session.emotions = session.emotions.slice(-10);
    }
  }

  // Generate motivational reminders
  generateMotivationalReminder(context: ConversationContext): string {
    const reminders = [
      "Remember, you're doing incredible work up there. Every day in space is a testament to human achievement.",
      "Your mental health is just as important as your physical health for mission success. You're taking care of both beautifully.",
      "The fact that you're engaging with your emotional wellbeing shows incredible self-awareness and strength.",
      "You're not just an astronaut - you're a pioneer of human resilience. Every challenge you overcome makes you stronger.",
      "Space missions are demanding, but you're handling them with grace. Remember to be kind to yourself.",
      "Your dedication to both your mission and your mental health is inspiring. You're setting an example for future space explorers."
    ];

    return reminders[Math.floor(Math.random() * reminders.length)];
  }

  // Generate crisis intervention response
  generateCrisisResponse(emotion: EmotionData): string {
    if (emotion.overall === 'critical' || emotion.voice.stress > 80) {
      return "I'm deeply concerned about your wellbeing right now. Your safety is my top priority. Please consider using the emergency contact feature to speak with ground control immediately. You don't have to face this alone, and there are people who can help you right now.";
    }
    return "";
  }

  // Clear conversation memory
  clearMemory(): void {
    this.conversationMemory.clear();
  }
}

export const aiResponseGenerator = AIResponseGenerator.getInstance();
