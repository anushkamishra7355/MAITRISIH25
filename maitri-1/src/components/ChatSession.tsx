import { useState, useRef, useEffect } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { ScrollArea } from './ui/scroll-area';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Alert, AlertDescription } from './ui/alert';
import { BreathingExercise } from './BreathingExercise';
import { MeditationGuide } from './MeditationGuide';
import { EmergencyContact } from './EmergencyContact';
import { 
  Send, 
  Mic, 
  MicOff, 
  Camera, 
  CameraOff, 
  Brain, 
  Heart, 
  AlertTriangle,
  Smile,
  Frown,
  Meh,
  PhoneOff,
  Activity,
  Loader2
} from 'lucide-react';
import { ChatMessage, EmotionData, MentalHealthAssessment } from '../types/session';
import { apiService, ChatRequest } from '../utils/apiService';

// Speech Recognition types
declare global {
  interface Window {
    SpeechRecognition: any;
    webkitSpeechRecognition: any;
  }
}

interface ChatSessionProps {
  assessment: MentalHealthAssessment;
  onEndSession: (messages: ChatMessage[], emotions: EmotionData[]) => void;
}

export function ChatSession({ assessment, onEndSession }: ChatSessionProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState('');
  const recognitionRef = useRef<SpeechRecognition | null>(null);
  const [isCameraOn, setIsCameraOn] = useState(false);
  const [isAutoScanning, setIsAutoScanning] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [showBreathingExercise, setShowBreathingExercise] = useState(false);
  const [showMeditationGuide, setShowMeditationGuide] = useState(false);
  const [showEmergencyContact, setShowEmergencyContact] = useState(false);
  const [currentEmotion, setCurrentEmotion] = useState<EmotionData>({
    facial: {
      happiness: 0,
      sadness: 0,
      anger: 0,
      fear: 0,
      surprise: 0,
      neutral: 100
    },
    voice: {
      stress: 0,
      energy: 0,
      confidence: 0
    },
    overall: 'neutral'
  });
  const [sessionEmotions, setSessionEmotions] = useState<EmotionData[]>([]);
  const [showEndDialog, setShowEndDialog] = useState(false);
  const [sessionStartTime] = useState(new Date());
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const [isBackendConnected, setIsBackendConnected] = useState(false);
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const checkBackendConnection = async () => {
    try {
      console.log('Checking backend connection...');
      setApiError('Checking connection...');
      
      const response = await apiService.healthCheck();
      console.log('Backend response:', response);
      
      setIsBackendConnected(true);
      setApiError(null);
      console.log('Backend connected successfully');
      
      // Add a success message
      const successMessage: ChatMessage = {
        id: Date.now().toString(),
        content: "✅ Backend connection successful! You can now use real emotion detection.",
        timestamp: new Date(),
        isBot: true,
        emotion: currentEmotion
      };
      setMessages(prev => [...prev, successMessage]);
      
    } catch (error) {
      console.warn('Backend not available, using fallback mode:', error);
      setIsBackendConnected(false);
      setApiError('Backend not available - using offline mode');
      
      // Add an error message
      const errorMessage: ChatMessage = {
        id: Date.now().toString(),
        content: "❌ Backend connection failed. Using offline mode. Please check if the backend server is running.",
        timestamp: new Date(),
        isBot: true,
        emotion: currentEmotion
      };
      setMessages(prev => [...prev, errorMessage]);
    }
  };

  useEffect(() => {
    checkBackendConnection();

    // Initialize with welcome message based on assessment
    const welcomeMessage = generateWelcomeMessage(assessment);
    setMessages([{
      id: '1',
      content: welcomeMessage,
      timestamp: new Date(),
      isBot: true
    }]);

    // Remove automatic emotion updates - emotions will only update based on conversation
    // const emotionInterval = setInterval(() => {
    //   updateEmotionAnalysis();
    // }, 3000);

    // return () => clearInterval(emotionInterval);
  }, [assessment]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  useEffect(() => {
    if (isCameraOn) {
      startCamera();
    } else {
      stopCamera();
    }

    // Cleanup on unmount
    return () => {
      if (isCameraOn) {
        stopCamera();
      }
    };
  }, [isCameraOn]);

  // Speech recognition setup
  useEffect(() => {
    if ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window) {
      const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
      recognitionRef.current = new SpeechRecognition();
      
      recognitionRef.current.continuous = true;
      recognitionRef.current.interimResults = true;
      recognitionRef.current.lang = 'en-US';

      recognitionRef.current.onresult = (event) => {
        let finalTranscript = '';
        for (let i = event.resultIndex; i < event.results.length; i++) {
          if (event.results[i].isFinal) {
            finalTranscript += event.results[i][0].transcript;
          }
        }
        if (finalTranscript) {
          setTranscript(finalTranscript);
          setInputValue(finalTranscript);
        }
      };

      recognitionRef.current.onerror = (event) => {
        console.error('Speech recognition error:', event.error);
        setIsRecording(false);
      };

      recognitionRef.current.onend = () => {
        setIsRecording(false);
      };
    }
  }, []);

  // Check camera availability on mount
  useEffect(() => {
    const checkCameraAvailability = async () => {
      try {
        // Enhanced environment checks for applications
        if (typeof window === 'undefined' || typeof navigator === 'undefined') {
          setCameraError('Web APIs not available in this environment');
          return;
        }

        if (!navigator.mediaDevices) {
          setCameraError('MediaDevices API not supported');
          return;
        }

        if (!navigator.mediaDevices.getUserMedia) {
          setCameraError('Camera API not supported');
          return;
        }
        
        // Try to enumerate devices, but handle security errors gracefully
        try {
          const devices = await navigator.mediaDevices.enumerateDevices();
          const hasCamera = devices.some(device => device.kind === 'videoinput');
          
          if (!hasCamera) {
            setCameraError('No camera device detected');
            return;
          }

          // Test permissions if available
          if (navigator.permissions) {
            try {
              const permissionStatus = await navigator.permissions.query({ name: 'camera' as PermissionName });
              if (permissionStatus.state === 'denied') {
                setCameraError('Camera permission denied in browser settings');
                return;
              }
            } catch (permError) {
              // Permission API might not be available, that's ok
              console.info('Permission API not available for camera check');
            }
          }

          // If we get here, camera should be available
          console.info('Camera appears to be available');
          
        } catch (enumerateError) {
          if (enumerateError instanceof Error) {
            if (enumerateError.name === 'SecurityError') {
              setCameraError('Camera access restricted by security policy');
            } else if (enumerateError.name === 'NotAllowedError') {
              setCameraError('Camera permission required');
            } else {
              setCameraError('Unable to check camera availability');
            }
          } else {
            setCameraError('Camera detection failed');
          }
        }
      } catch (error) {
        if (error instanceof Error) {
          if (error.name === 'SecurityError') {
            setCameraError('Camera access restricted by security policy');
          } else {
            setCameraError(`Camera check failed: ${error.message}`);
          }
        } else {
          setCameraError('Camera functionality unavailable');
        }
      }
    };

    checkCameraAvailability();
  }, []);

  const generateWelcomeMessage = (assessment: MentalHealthAssessment): string => {
    const mood = assessment.mood;
    const stress = assessment.stress;
    
    if (stress > 70) {
      return "I can see you're dealing with quite a bit of stress right now. I'm MAITRI, your AI companion here to listen and support you through this. What's weighing on your mind today?";
    } else if (mood < 30) {
      return "I notice you're going through a tough time. It's completely normal to have difficult days, especially in your challenging environment. I'm MAITRI, and I'm here to help you feel a bit better.";
    } else if (mood > 70) {
      return "It's wonderful to see you're feeling positive today! I'm MAITRI, your AI companion here to chat and help maintain this good energy. What's been going well for you?";
    } else {
      return "Hello! I'm MAITRI, your AI mental health companion. I'm glad you're taking time for your mental wellbeing today. I'm here to listen, support, and chat about whatever is on your mind. How are you feeling right now?";
    }
  };

  const startCamera = async () => {
    try {
      setCameraError(null);
      
      // Enhanced compatibility check for application environments
      if (typeof window === 'undefined' || typeof navigator === 'undefined') {
        throw new Error('Web APIs not available in this environment');
      }

      if (!navigator.mediaDevices) {
        throw new Error('MediaDevices API not supported');
      }

      if (!navigator.mediaDevices.getUserMedia) {
        throw new Error('getUserMedia not supported');
      }

      // Test permissions first in application environment
      try {
        const permissionStatus = await navigator.permissions?.query({ name: 'camera' as PermissionName });
        if (permissionStatus?.state === 'denied') {
          throw new Error('Camera permission denied by system');
        }
      } catch (permError) {
        // Permissions API might not be available, continue with getUserMedia
        console.info('Permissions API not available, proceeding with camera request');
      }

      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { 
          width: { ideal: 640, max: 1280 },
          height: { ideal: 480, max: 720 },
          facingMode: 'user',
          frameRate: { ideal: 15, max: 30 } // Lower framerate for better performance
        }, 
        audio: false 
      });
      
      if (videoRef.current) {
        // Enhanced video element handling
        videoRef.current.srcObject = stream;
        
        // Set video attributes for better compatibility
        videoRef.current.autoplay = true;
        videoRef.current.muted = true;
        videoRef.current.playsInline = true;
        
        // Handle loading and play events
        const handleLoadedMetadata = () => {
          if (videoRef.current) {
            videoRef.current.play().catch((playError) => {
              console.warn('Video play failed:', playError);
              // Don't throw error for play failures, camera still works
            });
          }
        };

        const handleError = (error: Event) => {
          console.warn('Video element error:', error);
          setCameraError('Video display error - camera may still be working');
        };

        videoRef.current.addEventListener('loadedmetadata', handleLoadedMetadata);
        videoRef.current.addEventListener('error', handleError);
        
        // Cleanup event listeners
        const currentVideo = videoRef.current;
        return () => {
          currentVideo?.removeEventListener('loadedmetadata', handleLoadedMetadata);
          currentVideo?.removeEventListener('error', handleError);
        };
      }
    } catch (error) {
      let errorMessage = 'Camera access unavailable';
      
      if (error instanceof Error) {
        switch (error.name) {
          case 'NotAllowedError':
            errorMessage = 'Camera permission denied. Please allow camera access in your browser/app settings.';
            break;
          case 'NotFoundError':
            errorMessage = 'No camera device found. Please connect a camera and try again.';
            break;
          case 'NotReadableError':
            errorMessage = 'Camera is busy or being used by another application.';
            break;
          case 'SecurityError':
            errorMessage = 'Camera access blocked by security policy or HTTPS required.';
            break;
          case 'TypeError':
            errorMessage = 'Camera not supported in this environment.';
            break;
          case 'AbortError':
            errorMessage = 'Camera request was aborted.';
            break;
          case 'OverconstrainedError':
            errorMessage = 'Camera constraints could not be satisfied.';
            break;
          default:
            errorMessage = `Camera error: ${error.message}`;
        }
      }
      
      console.warn('Camera access error:', error);
      setCameraError(errorMessage);
      setIsCameraOn(false);
    }
  };

  const stopCamera = () => {
    setCameraError(null);
    setIsAutoScanning(false);
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      // Enhanced cleanup
      stream.getTracks().forEach(track => {
        track.stop();
        console.info('Camera track stopped:', track.kind);
      });
      videoRef.current.srcObject = null;
      
      // Additional cleanup for video element
      if (videoRef.current) {
        videoRef.current.load(); // Reset video element
      }
    }
  };

  const autoScanFace = async () => {
    try {
      setIsAutoScanning(true);
      setIsCameraOn(true);
      
      // Start camera
      await startCamera();
      
      // Wait for camera to initialize
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Capture frame and detect emotion
      if (videoRef.current) {
        const canvas = document.createElement('canvas');
        const context = canvas.getContext('2d');
        if (context) {
          canvas.width = videoRef.current.videoWidth;
          canvas.height = videoRef.current.videoHeight;
          context.drawImage(videoRef.current, 0, 0);
          
          const imageData = canvas.toDataURL('image/jpeg');
          
          if (isBackendConnected) {
            // Send to backend for emotion detection
            try {
              const response = await apiService.detectEmotion({ image_data: imageData });
              const detectedEmotion = response.detected_emotion;
              
              // Update emotion state
              const newEmotion: EmotionData = {
                ...currentEmotion,
                overall: detectedEmotion as 'positive' | 'neutral' | 'negative' | 'critical'
              };
              setCurrentEmotion(newEmotion);
              setSessionEmotions(prev => [...prev, newEmotion]);
              
              // Add a message about the detected emotion
              const emotionMessage: ChatMessage = {
                id: Date.now().toString(),
                content: `I can see you're feeling ${detectedEmotion}. Let me help you with some recommendations.`,
                timestamp: new Date(),
                isBot: true,
                emotion: newEmotion
              };
              setMessages(prev => [...prev, emotionMessage]);
              
            } catch (error) {
              console.error('Error detecting emotion:', error);
              // Fallback message when backend fails
              const fallbackMessage: ChatMessage = {
                id: Date.now().toString(),
                content: "I scanned your face but couldn't connect to the emotion detection service. Please try the 'Check Connection' button and try again.",
                timestamp: new Date(),
                isBot: true,
                emotion: currentEmotion
              };
              setMessages(prev => [...prev, fallbackMessage]);
            }
          } else {
            // Offline mode - simulate emotion detection
            const simulatedEmotions = ['happy', 'sad', 'neutral', 'anxious', 'tired'];
            const detectedEmotion = simulatedEmotions[Math.floor(Math.random() * simulatedEmotions.length)];
            
            const newEmotion: EmotionData = {
              ...currentEmotion,
              overall: detectedEmotion as 'positive' | 'neutral' | 'negative' | 'critical'
            };
            setCurrentEmotion(newEmotion);
            setSessionEmotions(prev => [...prev, newEmotion]);
            
            const emotionMessage: ChatMessage = {
              id: Date.now().toString(),
              content: `I scanned your face and detected ${detectedEmotion} (simulated - backend offline). Please check connection for real detection.`,
              timestamp: new Date(),
              isBot: true,
              emotion: newEmotion
            };
            setMessages(prev => [...prev, emotionMessage]);
          }
        }
      }
      
      // Wait a bit more then turn off camera
      await new Promise(resolve => setTimeout(resolve, 1000));
      
    } catch (error) {
      console.error('Error in auto scan:', error);
    } finally {
      // Always turn off camera
      stopCamera();
      setIsAutoScanning(false);
    }
  };

  const updateEmotionFromBackend = (detectedEmotion: string) => {
    let emotionChanges = {
      happiness: 0,
      sadness: 0,
      anger: 0,
      fear: 0,
      stress: 0,
      energy: 0,
      confidence: 0
    };

    // Map backend emotions to emotion changes
    switch (detectedEmotion) {
      case 'happy':
        emotionChanges.happiness = 30;
        emotionChanges.energy = 20;
        emotionChanges.confidence = 15;
        break;
      case 'sad':
        emotionChanges.sadness = 35;
        emotionChanges.energy = -20;
        emotionChanges.confidence = -15;
        break;
      case 'angry':
        emotionChanges.anger = 30;
        emotionChanges.stress = 25;
        emotionChanges.energy = 10;
        break;
      case 'anxious':
        emotionChanges.fear = 30;
        emotionChanges.stress = 30;
        emotionChanges.confidence = -20;
        break;
      case 'tired':
        emotionChanges.energy = -25;
        emotionChanges.confidence = -10;
        break;
      case 'unwell':
        emotionChanges.sadness = 20;
        emotionChanges.energy = -15;
        emotionChanges.stress = 15;
        break;
      default:
        // neutral - no changes
        break;
    }

    // Apply changes
    const newEmotion: EmotionData = {
      facial: {
        happiness: Math.max(0, Math.min(100, currentEmotion.facial.happiness + emotionChanges.happiness)),
        sadness: Math.max(0, Math.min(100, currentEmotion.facial.sadness + emotionChanges.sadness)),
        anger: Math.max(0, Math.min(100, currentEmotion.facial.anger + emotionChanges.anger)),
        fear: Math.max(0, Math.min(100, currentEmotion.facial.fear + emotionChanges.fear)),
        surprise: currentEmotion.facial.surprise, // Keep surprise stable
        neutral: Math.max(0, Math.min(100, 100 - (emotionChanges.happiness + emotionChanges.sadness + emotionChanges.anger + emotionChanges.fear)))
      },
      voice: {
        stress: Math.max(0, Math.min(100, currentEmotion.voice.stress + emotionChanges.stress)),
        energy: Math.max(0, Math.min(100, currentEmotion.voice.energy + emotionChanges.energy)),
        confidence: Math.max(0, Math.min(100, currentEmotion.voice.confidence + emotionChanges.confidence))
      },
      overall: determineOverallMood({
        happiness: currentEmotion.facial.happiness + emotionChanges.happiness,
        stress: currentEmotion.voice.stress + emotionChanges.stress,
        energy: currentEmotion.voice.energy + emotionChanges.energy
      })
    };

    setCurrentEmotion(newEmotion);
    setSessionEmotions(prev => [...prev, newEmotion]);
  };

  const updateEmotionBasedOnMessage = (message: string, messageCount: number, detectedEmotion?: string) => {
    // Update emotions immediately based on detected emotion from backend (works for all messages up to 50+)
    if (detectedEmotion) {
      updateEmotionFromBackend(detectedEmotion);
      return;
    }
    
    // Fallback: Update emotions for all messages (removed 5-message limit)
    // This ensures emotion detection works consistently throughout the entire conversation

    const lowerMessage = message.toLowerCase();
    let emotionChanges = {
      happiness: 0,
      sadness: 0,
      anger: 0,
      fear: 0,
      stress: 0,
      energy: 0,
      confidence: 0
    };

    // Analyze message content for emotion indicators
    if (lowerMessage.includes('happy') || lowerMessage.includes('good') || lowerMessage.includes('great') || lowerMessage.includes('excited')) {
      emotionChanges.happiness += 15;
      emotionChanges.energy += 10;
      emotionChanges.confidence += 5;
    }
    
    if (lowerMessage.includes('sad') || lowerMessage.includes('depressed') || lowerMessage.includes('down') || lowerMessage.includes('lonely')) {
      emotionChanges.sadness += 20;
      emotionChanges.energy -= 10;
      emotionChanges.confidence -= 5;
    }
    
    if (lowerMessage.includes('angry') || lowerMessage.includes('mad') || lowerMessage.includes('frustrated') || lowerMessage.includes('annoyed')) {
      emotionChanges.anger += 15;
      emotionChanges.stress += 10;
    }
    
    if (lowerMessage.includes('anxious') || lowerMessage.includes('worried') || lowerMessage.includes('nervous') || lowerMessage.includes('scared')) {
      emotionChanges.fear += 15;
      emotionChanges.stress += 15;
      emotionChanges.confidence -= 10;
    }
    
    if (lowerMessage.includes('tired') || lowerMessage.includes('exhausted') || lowerMessage.includes('drained')) {
      emotionChanges.energy -= 15;
      emotionChanges.confidence -= 5;
    }

    // Apply gradual changes
    const newEmotion: EmotionData = {
      facial: {
        happiness: Math.max(0, Math.min(100, currentEmotion.facial.happiness + emotionChanges.happiness)),
        sadness: Math.max(0, Math.min(100, currentEmotion.facial.sadness + emotionChanges.sadness)),
        anger: Math.max(0, Math.min(100, currentEmotion.facial.anger + emotionChanges.anger)),
        fear: Math.max(0, Math.min(100, currentEmotion.facial.fear + emotionChanges.fear)),
        surprise: currentEmotion.facial.surprise, // Keep surprise stable
        neutral: Math.max(0, Math.min(100, 100 - (emotionChanges.happiness + emotionChanges.sadness + emotionChanges.anger + emotionChanges.fear)))
      },
      voice: {
        stress: Math.max(0, Math.min(100, currentEmotion.voice.stress + emotionChanges.stress)),
        energy: Math.max(0, Math.min(100, currentEmotion.voice.energy + emotionChanges.energy)),
        confidence: Math.max(0, Math.min(100, currentEmotion.voice.confidence + emotionChanges.confidence))
      },
      overall: determineOverallMood({
        happiness: currentEmotion.facial.happiness + emotionChanges.happiness,
        stress: currentEmotion.voice.stress + emotionChanges.stress,
        energy: currentEmotion.voice.energy + emotionChanges.energy
      })
    };

    setCurrentEmotion(newEmotion);
    setSessionEmotions(prev => [...prev, newEmotion]);
  };

  const determineOverallMood = (factors: { happiness: number; stress: number; energy?: number }): 'positive' | 'neutral' | 'negative' | 'critical' => {
    // For tired emotions, consider energy levels instead of just happiness
    if (factors.energy !== undefined && factors.energy < 20) {
      return 'negative'; // Tired is negative, not critical
    }
    
    if (factors.stress > 80 || factors.happiness < 20) return 'critical';
    if (factors.stress > 60 || factors.happiness < 40) return 'negative';
    if (factors.happiness > 70 && factors.stress < 30) return 'positive';
    return 'neutral';
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const captureFrame = (): string | undefined => {
    if (!videoRef.current) return undefined;
    
    try {
      const canvas = document.createElement('canvas');
      const context = canvas.getContext('2d');
      if (!context) return undefined;
      
      canvas.width = videoRef.current.videoWidth;
      canvas.height = videoRef.current.videoHeight;
      context.drawImage(videoRef.current, 0, 0);
      
      return canvas.toDataURL('image/jpeg', 0.8);
    } catch (error) {
      console.warn('Failed to capture frame:', error);
      return undefined;
    }
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim() || isLoading) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      content: inputValue,
      timestamp: new Date(),
      isBot: false,
      emotion: { ...currentEmotion }
    };

    setMessages(prev => [...prev, userMessage]);
    const currentInput = inputValue;
    setInputValue('');
    setIsLoading(true);
    setApiError(null);

    try {
      let aiResponse: string;
      let detectedEmotion: string | undefined;
      
      if (isBackendConnected) {
        // Use backend API
        const chatRequest: ChatRequest = {
          user_input: currentInput,
          emotion_data: currentEmotion,
          image_data: isCameraOn && videoRef.current ? captureFrame() : undefined
        };

        const response = await apiService.sendChatMessage(chatRequest);
        aiResponse = response.response;
        detectedEmotion = response.detected_emotion;
        
        // Update emotions based on backend detected emotion
        if (detectedEmotion) {
          updateEmotionFromBackend(detectedEmotion);
        }
      } else {
        // Fallback to local AI response
        aiResponse = generateAIResponse(currentInput, currentEmotion);
        // Update emotions based on user message content (fallback)
        updateEmotionBasedOnMessage(currentInput, messages.length + 1);
      }

      const botMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        content: aiResponse,
        timestamp: new Date(),
        isBot: true
      };

      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error('Error sending message:', error);
      setApiError('Failed to get AI response. Please try again.');
      
      // Fallback response
      const fallbackResponse = "I'm having trouble connecting right now, but I'm still here to listen. Please try again or let me know how you're feeling.";
      const botMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        content: fallbackResponse,
        timestamp: new Date(),
        isBot: true
      };
      setMessages(prev => [...prev, botMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const generateAIResponse = (userInput: string, emotion: EmotionData): string => {
    const stress = emotion.voice.stress;
    const happiness = emotion.facial.happiness;
    
    const responses = {
      highStress: [
        "I can sense you're feeling quite stressed right now. Let's take this one step at a time. Can you tell me what's causing the most pressure?",
        "Your stress levels seem elevated. Remember, it's okay to feel overwhelmed sometimes. Would you like to try a quick breathing exercise with me?",
        "I'm picking up on some tension in your voice. You're in a challenging situation, and your feelings are completely valid. What would help you feel more at ease right now?"
      ],
      lowMood: [
        "I can hear that you're going through a difficult time. It's brave of you to reach out and talk about it. What's been the hardest part of your day?",
        "Your emotions are telling me you might be struggling right now. Please know that what you're feeling is normal and temporary. I'm here to support you.",
        "I sense some sadness in your expression. It's completely okay to have these feelings, especially in your situation. What's weighing on your heart?"
      ],
      positive: [
        "I can see you're in a good headspace right now - that's wonderful! What's been bringing you joy or satisfaction today?",
        "Your positive energy is coming through clearly. It's great to see you feeling good. What's been going well for you?",
        "I'm picking up on some really positive emotions from you. That's fantastic! Tell me more about what's making you feel this way."
      ],
      neutral: [
        "I'm here and listening. How has your day been treating you so far?",
        "Thanks for sharing that with me. What else is on your mind today?",
        "I appreciate you opening up. What would you like to talk about next?"
      ]
    };

    if (stress > 70) {
      return responses.highStress[Math.floor(Math.random() * responses.highStress.length)];
    } else if (happiness < 30) {
      return responses.lowMood[Math.floor(Math.random() * responses.lowMood.length)];
    } else if (happiness > 70 && stress < 30) {
      return responses.positive[Math.floor(Math.random() * responses.positive.length)];
    } else {
      return responses.neutral[Math.floor(Math.random() * responses.neutral.length)];
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleEndSession = () => {
    onEndSession(messages, sessionEmotions);
  };

  const getEmotionColor = (emotion: string) => {
    switch (emotion) {
      case 'positive': return 'bg-green-500';
      case 'neutral': return 'bg-blue-500';
      case 'negative': return 'bg-orange-500';
      case 'critical': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getEmotionIcon = (emotion: string) => {
    switch (emotion) {
      case 'positive': return Smile;
      case 'negative': return Frown;
      case 'critical': return AlertTriangle;
      default: return Meh;
    }
  };

  const sessionDuration = Math.floor((new Date().getTime() - sessionStartTime.getTime()) / 1000 / 60);
  const EmotionIcon = getEmotionIcon(currentEmotion.overall);

  return (
    <div className="h-screen bg-background flex overflow-hidden">
      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col min-h-0">
        {/* Header */}
        <div className="bg-card border-b border-border p-4 flex-shrink-0">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Avatar className="w-10 h-10">
                <AvatarFallback className="bg-blue-500 text-white">
                  <Brain className="w-5 h-5" />
                </AvatarFallback>
              </Avatar>
              <div>
                <h2 className="font-semibold">MAITRI AI Companion</h2>
                <div className="flex items-center justify-between">
                <p className="text-sm text-muted-foreground">
                  Session time: {sessionDuration} min • {messages.length} messages
                    {isBackendConnected ? (
                      <span className="ml-2 text-green-500">• Backend Connected</span>
                    ) : (
                      <span className="ml-2 text-orange-500">• Offline Mode</span>
                    )}
                  </p>
                  <div className="flex gap-1">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={checkBackendConnection}
                      className="text-xs hover:bg-blue-50 hover:border-blue-300 cursor-pointer"
                      disabled={false}
                    >
                      <Activity className="w-3 h-3 mr-1" />
                      Check Connection
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        console.log('Test button clicked');
                        fetch('http://localhost:8000/api/health')
                          .then(res => res.json())
                          .then(data => {
                            console.log('Direct fetch success:', data);
                            alert('Direct connection test successful!');
                          })
                          .catch(err => {
                            console.error('Direct fetch failed:', err);
                            alert('Direct connection test failed: ' + err.message);
                          });
                      }}
                      className="text-xs hover:bg-green-50 hover:border-green-300 cursor-pointer"
                    >
                      Test
                    </Button>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Button
                variant={isAutoScanning ? "default" : "outline"}
                size="sm"
                onClick={autoScanFace}
                disabled={isAutoScanning || cameraError !== null}
                className={isAutoScanning ? "bg-blue-500 hover:bg-blue-600" : ""}
              >
                {isAutoScanning ? <Loader2 className="w-4 h-4 animate-spin" /> : <Brain className="w-4 h-4" />}
                {isAutoScanning ? 'Scanning...' : 'Auto Scan'}
              </Button>
              <Button
                variant={isRecording ? "destructive" : "outline"}
                size="sm"
                onClick={() => {
                  if (isRecording) {
                    if (recognitionRef.current) {
                      recognitionRef.current.stop();
                    }
                    setIsRecording(false);
                  } else {
                    if (recognitionRef.current) {
                      recognitionRef.current.start();
                      setIsRecording(true);
                    }
                  }
                }}
              >
                {isRecording ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                {isRecording ? 'Recording...' : 'Start Recording'}
              </Button>
              <Button
                variant="destructive"
                size="sm"
                onClick={handleEndSession}
                className="ml-4"
              >
                <PhoneOff className="w-4 h-4 mr-2" />
                End Session
              </Button>
            </div>
          </div>
        </div>

        {/* Current Emotion Alert */}
        {currentEmotion.overall === 'critical' && (
          <div className="mx-4 mt-4 flex-shrink-0">
            <Alert className="border-red-500/50 bg-red-500/10">
              <AlertTriangle className="w-4 h-4" />
              <AlertDescription>
                High stress or negative emotions detected. Consider taking a break or contacting ground support.
              </AlertDescription>
            </Alert>
          </div>
        )}

        {/* Demo Mode Alert */}
        {cameraError && isCameraOn && (
          <div className="mx-4 mt-4 flex-shrink-0">
            <Alert className="border-orange-500/50 bg-orange-500/10">
              <Camera className="w-4 h-4" />
              <AlertDescription>
                Camera not available - using simulated emotion analysis for demonstration. Real deployment would use actual camera feed.
              </AlertDescription>
            </Alert>
          </div>
        )}

        {/* API Error Alert */}
        {apiError && (
          <div className="mx-4 mt-4 flex-shrink-0">
            <Alert className="border-red-500/50 bg-red-500/10">
              <AlertTriangle className="w-4 h-4" />
              <AlertDescription>
                {apiError}
              </AlertDescription>
            </Alert>
          </div>
        )}

        {/* Backend Status Alert */}
        {!isBackendConnected && (
          <div className="mx-4 mt-4 flex-shrink-0">
            <Alert className="border-yellow-500/50 bg-yellow-500/10">
              <Activity className="w-4 h-4" />
              <AlertDescription>
                Backend not available - using offline mode. Some features may be limited.
              </AlertDescription>
            </Alert>
          </div>
        )}

        {/* Messages - Fixed scrolling */}
        <div className="flex-1 min-h-0 p-4">
          <ScrollArea className="h-full">
            <div className="space-y-4 max-w-4xl mx-auto pb-4">
              {messages.map((message) => (
                <div
                  key={message.id}
                  className={`flex gap-3 ${message.isBot ? 'justify-start' : 'justify-end'}`}
                >
                  {message.isBot && (
                    <Avatar className="w-8 h-8 mt-1 flex-shrink-0">
                      <AvatarFallback className="bg-blue-500 text-white">
                        <Brain className="w-4 h-4" />
                      </AvatarFallback>
                    </Avatar>
                  )}
                  
                  <div className={`max-w-2xl ${message.isBot ? 'text-left' : 'text-right'}`}>
                    <Card className={`${
                      message.isBot 
                        ? 'bg-secondary' 
                        : 'bg-primary text-primary-foreground'
                    }`}>
                      <CardContent className="p-3">
                        <p className="whitespace-pre-wrap">{message.content}</p>
                        <p className={`text-xs mt-2 ${
                          message.isBot ? 'text-muted-foreground' : 'text-primary-foreground/70'
                        }`}>
                          {message.timestamp.toLocaleTimeString()}
                        </p>
                      </CardContent>
                    </Card>
                    
                    {message.emotion && !message.isBot && (
                      <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
                        <EmotionIcon className="w-3 h-3" />
                        <span>Detected mood: {message.emotion.overall}</span>
                        <Badge 
                          variant="outline" 
                          className={`${getEmotionColor(message.emotion.overall)} text-white border-0`}
                        >
                          {message.emotion.overall}
                        </Badge>
                      </div>
                    )}
                  </div>
                  
                  {!message.isBot && (
                    <Avatar className="w-8 h-8 mt-1 flex-shrink-0">
                      <AvatarFallback>U</AvatarFallback>
                    </Avatar>
                  )}
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>
          </ScrollArea>
        </div>

        {/* Input Area */}
        <div className="bg-card border-t border-border p-4 flex-shrink-0">
          <div className="max-w-4xl mx-auto">
            <div className="flex gap-2">
              <Input
                placeholder="Share your thoughts and feelings..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                className="flex-1"
                disabled={isLoading}
              />
              <Button 
                onClick={handleSendMessage} 
                disabled={!inputValue.trim() || isLoading}
              >
                {isLoading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                <Send className="w-4 h-4" />
                )}
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Emotion Monitoring Sidebar - Fixed height */}
      <div className="w-80 bg-card border-l border-border flex flex-col min-h-0">
        <div className="p-4 flex-1 overflow-y-auto">
          <div className="space-y-4">
            {/* Camera Feed */}
            {isCameraOn && (
              <Card>
                <CardContent className="p-4">
                  <h4 className="font-medium mb-3 flex items-center gap-2">
                    <Camera className="w-4 h-4" />
                    Facial Analysis
                  </h4>
                  
                  {cameraError ? (
                    <div className="w-full h-32 bg-black rounded-lg flex items-center justify-center">
                      <div className="text-center">
                        <CameraOff className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                        <p className="text-xs text-red-400 px-2 break-words">{cameraError}</p>
                        <p className="text-xs text-gray-400 mt-1">Demo mode active</p>
                      </div>
                    </div>
                  ) : (
                    <div className="relative">
                    <video
                      ref={videoRef}
                      autoPlay
                      muted
                      playsInline
                      className="w-full h-32 bg-black rounded-lg object-cover"
                      style={{ transform: 'scaleX(-1)' }}
                      onError={(e) => {
                        console.warn('Video element error event:', e);
                        setCameraError('Video display error occurred');
                      }}
                      onLoadStart={() => console.info('Video loading started')}
                      onCanPlay={() => console.info('Video can play')}
                    />
                      {isAutoScanning && (
                        <div className="absolute inset-0 bg-blue-500/20 rounded-lg flex items-center justify-center">
                          <div className="text-center text-white">
                            <Loader2 className="w-8 h-8 animate-spin mx-auto mb-2" />
                            <p className="text-sm font-medium">Scanning Face...</p>
                            <p className="text-xs opacity-75">Detecting emotion</p>
                          </div>
                        </div>
                      )}
                    </div>
                  )} 
                  
                  <p className="text-xs text-muted-foreground mt-2">
                    {cameraError ? 'Using simulated emotion analysis' : 'Camera feed for real-time emotion analysis'}
                  </p>
                </CardContent>
              </Card>
            )}

            {/* Current Emotion Status */}
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center justify-between mb-3">
                  <h4 className="font-medium flex items-center gap-2">
                    <Activity className="w-4 h-4" />
                    Current Mood
                  </h4>
                  <Badge className={`${getEmotionColor(currentEmotion.overall)} text-white border-0`}>
                    {currentEmotion.overall}
                  </Badge>
                </div>
                
                <div className="space-y-3">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span>Overall Wellbeing</span>
                      <span>{Math.round((currentEmotion.facial.happiness + (100 - currentEmotion.voice.stress)) / 2)}%</span>
                    </div>
                    <Progress value={Math.round((currentEmotion.facial.happiness + (100 - currentEmotion.voice.stress)) / 2)} className="h-2" />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Facial Expression Analysis */}
            <Card>
              <CardContent className="p-4">
                <h4 className="font-medium mb-3">Facial Analysis</h4>
                <div className="space-y-2">
                  {Object.entries(currentEmotion.facial).slice(0, 4).map(([emotion, value]) => (
                    <div key={emotion}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="capitalize">{emotion}</span>
                        <span>{Math.round(value)}%</span>
                      </div>
                      <Progress value={value} className="h-1.5" />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Voice Analysis */}
            <Card>
              <CardContent className="p-4">
                <h4 className="font-medium mb-3">Voice Analysis</h4>
                <div className="space-y-2">
                  {Object.entries(currentEmotion.voice).map(([metric, value]) => (
                    <div key={metric}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="capitalize">{metric}</span>
                        <span>{Math.round(value)}%</span>
                      </div>
                      <Progress 
                        value={value} 
                        className={`h-1.5 ${
                          metric === 'stress' && value > 70 ? '[&>div]:bg-red-500' : ''
                        }`}
                      />
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Quick Support Actions */}
            <Card>
              <CardContent className="p-4">
                <h4 className="font-medium mb-3">Quick Support</h4>
                <div className="space-y-2">
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="w-full justify-start transition-all duration-300 hover:scale-105"
                    onClick={() => setShowBreathingExercise(true)}
                  >
                    <Heart className="w-4 h-4 mr-2" />
                    Breathing Exercise
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="w-full justify-start transition-all duration-300 hover:scale-105"
                    onClick={() => setShowMeditationGuide(true)}
                  >
                    <Brain className="w-4 h-4 mr-2" />
                    Meditation Guide
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="w-full justify-start transition-all duration-300 hover:scale-105"
                    onClick={() => setShowEmergencyContact(true)}
                  >
                    <AlertTriangle className="w-4 h-4 mr-2" />
                    Emergency Contact
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
      
      {/* Breathing Exercise Modal */}
      {showBreathingExercise && (
        <BreathingExercise onClose={() => setShowBreathingExercise(false)} />
      )}
      
      {/* Meditation Guide Modal */}
      {showMeditationGuide && (
        <MeditationGuide onClose={() => setShowMeditationGuide(false)} />
      )}
      
      {/* Emergency Contact Modal */}
      {showEmergencyContact && (
        <EmergencyContact onClose={() => setShowEmergencyContact(false)} />
      )}
    </div>
  );
}