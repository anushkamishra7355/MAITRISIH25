export interface User {
  id: string;
  name: string;
  email: string;
  astronautId: string;
  mission: string;
  avatar?: string;
}

export interface ChatMessage {
  id: string;
  content: string;
  timestamp: Date;
  isBot: boolean;
  emotion?: EmotionData;
}

export interface EmotionData {
  facial: {
    happiness: number;
    sadness: number;
    anger: number;
    fear: number;
    surprise: number;
    neutral: number;
  };
  voice: {
    stress: number;
    energy: number;
    confidence: number;
  };
  overall: 'positive' | 'neutral' | 'negative' | 'critical';
}

export interface HealthMetrics {
  mentalWellbeing: number;
  stressLevel: number;
  sleepQuality: number;
  socialConnection: number;
  moodStability: number;
  lastUpdated: Date;
}

export interface CriticalAlert {
  id: string;
  type: 'stress' | 'panic' | 'medical' | 'isolation';
  severity: 'low' | 'medium' | 'high' | 'critical';
  timestamp: Date;
  description: string;
  resolved: boolean;
}