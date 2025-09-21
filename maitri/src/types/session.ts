export interface ChatSession {
  id: string;
  startTime: Date;
  endTime?: Date;
  messages: ChatMessage[];
  emotionAnalysis: SessionEmotionAnalysis;
  initialAssessment: MentalHealthAssessment;
  feedback?: UserFeedback;
}

export interface SessionEmotionAnalysis {
  averageMood: 'positive' | 'neutral' | 'negative' | 'critical';
  moodProgression: MoodPoint[];
  stressLevels: number[];
  keyMoments: EmotionMoment[];
  overallSummary: string;
}

export interface MoodPoint {
  timestamp: Date;
  mood: number; // 0-100
  dominant_emotion: string;
}

export interface EmotionMoment {
  timestamp: Date;
  type: 'peak_stress' | 'mood_shift' | 'positive_moment' | 'concern';
  description: string;
  intensity: number;
}

export interface MentalHealthAssessment {
  stress: number;
  energy: number;
  mood: number;
  anxiety: number;
  focus: number;
  sleepQuality: number;
  workload: number;
  socialConnection: number;
  responses: AssessmentResponse[];
}

export interface AssessmentResponse {
  question: string;
  answer: number | string;
  category: string;
}

export interface UserFeedback {
  sessionRating: number; // 1-5
  helpfulness: number; // 1-5
  aiEmpathy: number; // 1-5
  comments: string;
  wouldRecommend: boolean;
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