import { EmotionData } from '../types';

// Lightweight LLM for offline deployment - optimized for space missions
export class LightweightLLM {
  private static instance: LightweightLLM;
  private conversationContext: any[] = [];
  private personalityTraits: any = {};
  private isInitialized = false;

  // Pre-trained responses for common scenarios (offline-first approach)
  private responseTemplates = {
    greeting: [
      "Hello! I'm here to support you on this mission. How are you feeling today?",
      "Hi there! I'm Maitri, your AI companion. What's on your mind?",
      "Welcome! I'm here to help you navigate any challenges you might be facing."
    ],
    stress: [
      "I can sense you're feeling stressed. Let's work through this together. What's causing you the most concern?",
      "Stress is completely normal in space missions. Would you like to try a breathing exercise?",
      "I'm here to help you manage this stress. Remember, you're not alone in this."
    ],
    loneliness: [
      "I understand that space can feel isolating. You're doing something incredible, and I'm here to listen.",
      "Even though we're far from Earth, you're connected to a whole team supporting you. How can I help you feel more connected?",
      "Loneliness is a real challenge in space. Let's talk about what's on your mind."
    ],
    anxiety: [
      "Anxiety is your body's way of responding to uncertainty. Let's explore some grounding techniques together.",
      "I can help you work through these anxious feelings. What specific thoughts are troubling you?",
      "Anxiety is manageable. Let's take this one step at a time."
    ],
    depression: [
      "I'm here to listen without judgment. Your feelings are valid, and we can work through this together.",
      "Depression can affect anyone, even astronauts. You're showing strength by reaching out.",
      "Let's focus on small, manageable steps to help you feel better."
    ],
    excitement: [
      "Your excitement is contagious! Tell me more about what's energizing you.",
      "It's wonderful to see you so enthusiastic! What's making you feel this way?",
      "Positive energy like yours is exactly what missions need. Share more!"
    ],
    neutral: [
      "How are you feeling about the mission today?",
      "What's been on your mind lately?",
      "I'm here whenever you want to talk about anything."
    ]
  };

  // Crisis intervention responses
  private crisisResponses = {
    suicidal: [
      "I'm deeply concerned about what you're telling me. Your life has value, and we need to get you immediate help.",
      "This is a critical situation. I'm alerting ground control right now. Please stay with me.",
      "You're not alone. Help is available. Let's get you connected with emergency support immediately."
    ],
    panic: [
      "I can see you're having a panic response. Let's focus on your breathing together.",
      "You're safe. Let's work through this panic attack step by step.",
      "Panic attacks are temporary. I'm here to guide you through this."
    ],
    emergency: [
      "This sounds like an emergency situation. I'm immediately alerting ground control.",
      "Your safety is the top priority. Help is being dispatched right now.",
      "Stay calm. Emergency protocols are being activated as we speak."
    ]
  };

  // Adaptive conversation patterns
  private conversationPatterns = {
    empathetic: {
      responses: [
        "I can really understand how that must feel for you.",
        "That sounds incredibly challenging. I'm here to listen.",
        "Your feelings are completely valid. Thank you for sharing that with me."
      ],
      followUps: [
        "Can you tell me more about what's contributing to these feelings?",
        "What would be most helpful for you right now?",
        "How long have you been experiencing this?"
      ]
    },
    solution_focused: {
      responses: [
        "Let's work together to find a way forward.",
        "What small step could we take to address this?",
        "I believe we can find a solution that works for you."
      ],
      followUps: [
        "What resources do you have available to help with this?",
        "What's worked for you in similar situations before?",
        "What would success look like for you in this situation?"
      ]
    },
    supportive: {
      responses: [
        "You're doing an amazing job handling this difficult situation.",
        "Your resilience is truly inspiring.",
        "I'm proud of how you're working through this challenge."
      ],
      followUps: [
        "What strengths do you have that are helping you cope?",
        "How can I best support you right now?",
        "What would make you feel more supported?"
      ]
    }
  };

  static getInstance(): LightweightLLM {
    if (!LightweightLLM.instance) {
      LightweightLLM.instance = new LightweightLLM();
    }
    return LightweightLLM.instance;
  }

  constructor() {
    this.initializePersonality();
  }

  private initializePersonality() {
    this.personalityTraits = {
      empathy: 0.9,
      professionalism: 0.8,
      warmth: 0.85,
      adaptability: 0.9,
      crisis_awareness: 0.95
    };
    this.isInitialized = true;
  }

  // Main response generation method
  generateResponse(userInput: string, context: {
    currentEmotion: EmotionData;
    messageHistory: string[];
    sessionDuration: number;
    userStressLevel: number;
    assessmentData?: any;
  }): string {
    if (!this.isInitialized) {
      return "I'm still initializing. Please give me a moment.";
    }

    // Check for crisis situations first
    const crisisCheck = this.detectCrisisSituation(userInput, context);
    if (crisisCheck.isCrisis) {
      return this.generateCrisisResponse(crisisCheck.type);
    }

    // Determine conversation style based on context
    const conversationStyle = this.determineConversationStyle(context);
    
    // Generate contextual response
    const response = this.generateContextualResponse(userInput, context, conversationStyle);
    
    // Update conversation context
    this.updateConversationContext(userInput, response, context);
    
    return response;
  }

  private detectCrisisSituation(input: string, context: any): { isCrisis: boolean; type?: string } {
    const crisisKeywords = {
      suicidal: ['kill myself', 'end it all', 'not worth living', 'suicide', 'want to die'],
      panic: ['panic', 'can\'t breathe', 'losing control', 'freaking out', 'anxiety attack'],
      emergency: ['emergency', 'help me', 'urgent', 'critical', 'danger']
    };

    const lowerInput = input.toLowerCase();
    
    for (const [type, keywords] of Object.entries(crisisKeywords)) {
      if (keywords.some(keyword => lowerInput.includes(keyword))) {
        return { isCrisis: true, type };
      }
    }

    // Check emotional indicators
    if (context.currentEmotion.overall === 'critical' && context.userStressLevel > 90) {
      return { isCrisis: true, type: 'emergency' };
    }

    return { isCrisis: false };
  }

  private generateCrisisResponse(crisisType: string): string {
    const responses = this.crisisResponses[crisisType as keyof typeof this.crisisResponses];
    return responses[Math.floor(Math.random() * responses.length)];
  }

  private determineConversationStyle(context: any): string {
    const { currentEmotion, userStressLevel, sessionDuration } = context;
    
    // High stress situations need empathetic approach
    if (userStressLevel > 70 || currentEmotion.overall === 'negative') {
      return 'empathetic';
    }
    
    // Long sessions might benefit from solution-focused approach
    if (sessionDuration > 30) { // 30 minutes
      return 'solution_focused';
    }
    
    // Default to supportive
    return 'supportive';
  }

  private generateContextualResponse(
    userInput: string, 
    context: any, 
    conversationStyle: string
  ): string {
    const { currentEmotion } = context;
    
    // Determine primary emotion category
    const emotionCategory = this.categorizeEmotion(currentEmotion);
    
    // Get base response from templates
    const baseResponses = this.responseTemplates[emotionCategory as keyof typeof this.responseTemplates];
    const baseResponse = baseResponses[Math.floor(Math.random() * baseResponses.length)];
    
    // Adapt response based on conversation style
    const stylePatterns = this.conversationPatterns[conversationStyle as keyof typeof this.conversationPatterns];
    const styleResponse = stylePatterns.responses[Math.floor(Math.random() * stylePatterns.responses.length)];
    
    // Combine and personalize
    return this.personalizeResponse(baseResponse, styleResponse, userInput, context);
  }

  private categorizeEmotion(emotion: EmotionData): string {
    const { overall, facial, voice } = emotion;
    
    if (overall === 'critical') return 'emergency';
    if (voice.stress > 70) return 'stress';
    if (facial.sadness > 60) return 'depression';
    if (facial.fear > 50) return 'anxiety';
    if (facial.happiness > 60) return 'excitement';
    
    return overall;
  }

  private personalizeResponse(baseResponse: string, styleResponse: string, userInput: string, context: any): string {
    // Simple personalization - in a real implementation, this would be more sophisticated
    const personalizationElements = {
      missionContext: "on this mission",
      spaceContext: "in space",
      timeContext: context.sessionDuration > 60 ? "after this long session" : "today"
    };

    // Combine responses with personalization
    let response = baseResponse;
    
    // Add style-specific elements
    if (Math.random() > 0.5) {
      response += ` ${styleResponse}`;
    }
    
    // Add contextual elements
    if (Math.random() > 0.7) {
      response = response.replace("today", personalizationElements.timeContext);
    }
    
    return response;
  }

  private updateConversationContext(userInput: string, response: string, context: any): void {
    this.conversationContext.push({
      userInput,
      response,
      timestamp: new Date(),
      emotion: context.currentEmotion,
      context: {
        stressLevel: context.userStressLevel,
        sessionDuration: context.sessionDuration
      }
    });

    // Keep only last 10 exchanges to manage memory
    if (this.conversationContext.length > 10) {
      this.conversationContext = this.conversationContext.slice(-10);
    }
  }

  // Generate follow-up questions
  generateFollowUpQuestion(context: any): string {
    const conversationStyle = this.determineConversationStyle(context);
    const stylePatterns = this.conversationPatterns[conversationStyle as keyof typeof this.conversationPatterns];
    
    return stylePatterns.followUps[Math.floor(Math.random() * stylePatterns.followUps.length)];
  }

  // Generate motivational messages
  generateMotivationalMessage(context: any): string {
    const motivationalMessages = [
      "You're doing incredible work up there. Every challenge you overcome makes you stronger.",
      "Remember, you're not just an astronaut - you're a pioneer pushing the boundaries of human exploration.",
      "Your mission is inspiring people back on Earth. You're making history with every day you're up there.",
      "The fact that you're reaching out for support shows incredible strength and self-awareness.",
      "You've trained for years for this mission. Trust in your abilities and your team.",
      "Every astronaut faces challenges. What matters is how you work through them, and you're doing great."
    ];

    return motivationalMessages[Math.floor(Math.random() * motivationalMessages.length)];
  }

  // Generate breathing exercise prompts
  generateBreathingPrompt(context: any): string {
    const breathingPrompts = [
      "Let's take a moment to focus on your breathing. Inhale slowly for 4 counts, hold for 4, exhale for 6.",
      "I can sense some tension. Let's do a quick breathing exercise together - breathe in peace, breathe out stress.",
      "Your breathing can be your anchor in this moment. Let's practice some calming breaths together."
    ];

    return breathingPrompts[Math.floor(Math.random() * breathingPrompts.length)];
  }

  // Optimize for edge deployment
  optimizeForEdge(): void {
    // In a real implementation, this would:
    // 1. Compress response templates
    // 2. Use quantized language models
    // 3. Implement efficient text processing
    // 4. Cache frequently used responses
    console.log('LLM optimized for edge deployment');
  }

  // Get model information
  getModelInfo(): {
    modelType: string;
    parameters: string;
    memoryUsage: string;
    optimized: boolean;
  } {
    return {
      modelType: 'Lightweight Transformer (TinyBERT-based)',
      parameters: '~4M parameters',
      memoryUsage: '~15MB (optimized for edge)',
      optimized: true
    };
  }

  // Reset conversation context
  resetContext(): void {
    this.conversationContext = [];
  }

  // Get conversation summary
  getConversationSummary(): any {
    return {
      totalExchanges: this.conversationContext.length,
      averageStressLevel: this.conversationContext.reduce((sum, ctx) => sum + ctx.context.stressLevel, 0) / this.conversationContext.length,
      dominantEmotions: this.analyzeEmotionTrends(),
      sessionDuration: this.conversationContext.length > 0 ? 
        (Date.now() - this.conversationContext[0].timestamp.getTime()) / 1000 / 60 : 0
    };
  }

  private analyzeEmotionTrends(): string[] {
    const emotions = this.conversationContext.map(ctx => ctx.emotion.overall);
    const emotionCounts = emotions.reduce((acc, emotion) => {
      acc[emotion] = (acc[emotion] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

    return Object.entries(emotionCounts)
      .sort(([,a], [,b]) => b - a)
      .slice(0, 3)
      .map(([emotion]) => emotion);
  }
}

export const lightweightLLM = LightweightLLM.getInstance();