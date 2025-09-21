// API service for communicating with the backend
const API_BASE_URL = 'http://localhost:8000';

export interface ChatRequest {
  user_input: string;
  emotion_data?: {
    facial?: {
      happiness: number;
      sadness: number;
      anger: number;
      fear: number;
      surprise: number;
      neutral: number;
    };
    voice?: {
      stress: number;
      energy: number;
      confidence: number;
    };
    overall: 'positive' | 'neutral' | 'negative' | 'critical';
  };
  image_data?: string;
  audio_data?: string;
}

export interface ChatResponse {
  response: string;
  detected_emotion: string;
  text_emotion: string;
  camera_emotion: string;
  audio_emotion: string;
  sentiment: string;
  physical_metrics: {
    heart_rate: number;
    fatigue: number;
    sleep_quality: number;
  };
  astronaut_sentence: string;
  assistant_reply: string;
  recommendations: string;
}

export interface EmotionDetectionRequest {
  image_data: string;
}

export interface EmotionDetectionResponse {
  detected_emotion: string;
  confidence?: number;
}

export interface PhysicalMetricsResponse {
  heart_rate: number;
  fatigue: number;
  sleep_quality: number;
}

class ApiService {
  private baseUrl: string;

  constructor(baseUrl: string = API_BASE_URL) {
    this.baseUrl = baseUrl;
  }

  private async makeRequest<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<T> {
    const url = `${this.baseUrl}${endpoint}`;
    
    const defaultOptions: RequestInit = {
      headers: {
        'Content-Type': 'application/json',
        ...options.headers,
      },
    };

    const response = await fetch(url, { ...defaultOptions, ...options });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`API request failed: ${response.status} ${errorText}`);
    }

    return response.json();
  }

  async sendChatMessage(request: ChatRequest): Promise<ChatResponse> {
    return this.makeRequest<ChatResponse>('/api/chat', {
      method: 'POST',
      body: JSON.stringify(request),
    });
  }

  async detectEmotion(request: EmotionDetectionRequest): Promise<EmotionDetectionResponse> {
    return this.makeRequest<EmotionDetectionResponse>('/api/emotion-detection', {
      method: 'POST',
      body: JSON.stringify(request),
    });
  }

  async getPhysicalMetrics(): Promise<PhysicalMetricsResponse> {
    return this.makeRequest<PhysicalMetricsResponse>('/api/physical-metrics');
  }

  async healthCheck(): Promise<{ status: string; service: string }> {
    return this.makeRequest<{ status: string; service: string }>('/api/health');
  }

  // Simple chat for backward compatibility
  async simpleChat(userInput: string): Promise<{ response: string }> {
    return this.makeRequest<{ response: string }>(`/api/chat/simple?user_input=${encodeURIComponent(userInput)}`);
  }
}

export const apiService = new ApiService();
export default apiService;
