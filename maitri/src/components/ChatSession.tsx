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
  Activity
} from 'lucide-react';
import { ChatMessage, EmotionData, MentalHealthAssessment } from '../types/session';

interface ChatSessionProps {
  assessment: MentalHealthAssessment;
  onEndSession: (messages: ChatMessage[], emotions: EmotionData[]) => void;
}

export function ChatSession({ assessment, onEndSession }: ChatSessionProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [isCameraOn, setIsCameraOn] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [showBreathingExercise, setShowBreathingExercise] = useState(false);
  const [showMeditationGuide, setShowMeditationGuide] = useState(false);
  const [showEmergencyContact, setShowEmergencyContact] = useState(false);
  const [currentEmotion, setCurrentEmotion] = useState<EmotionData>({
    facial: {
      happiness: 50,
      sadness: 20,
      anger: 10,
      fear: 15,
      surprise: 5,
      neutral: 60
    },
    voice: {
      stress: 30,
      energy: 70,
      confidence: 75
    },
    overall: 'neutral'
  });
  const [sessionEmotions, setSessionEmotions] = useState<EmotionData[]>([]);
  const [showEndDialog, setShowEndDialog] = useState(false);
  const [sessionStartTime] = useState(new Date());
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    // Initialize with welcome message based on assessment
    const welcomeMessage = generateWelcomeMessage(assessment);
    setMessages([{
      id: '1',
      content: welcomeMessage,
      timestamp: new Date(),
      isBot: true
    }]);

    // Simulate real-time emotion updates
    const emotionInterval = setInterval(() => {
      updateEmotionAnalysis();
    }, 3000);

    return () => clearInterval(emotionInterval);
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

  const updateEmotionAnalysis = () => {
    // Simulate real-time emotion analysis
    // In demo mode (when camera is not available), use more realistic simulated patterns
    const isDemo = cameraError !== null;
    
    let emotionChange = isDemo ? 5 : 20; // Smaller changes in demo mode
    
    const newEmotion: EmotionData = {
      facial: {
        happiness: Math.max(0, Math.min(100, currentEmotion.facial.happiness + (Math.random() - 0.5) * emotionChange)),
        sadness: Math.max(0, Math.min(100, currentEmotion.facial.sadness + (Math.random() - 0.5) * (emotionChange * 0.75))),
        anger: Math.max(0, Math.min(100, currentEmotion.facial.anger + (Math.random() - 0.5) * (emotionChange * 0.5))),
        fear: Math.max(0, Math.min(100, currentEmotion.facial.fear + (Math.random() - 0.5) * (emotionChange * 0.6))),
        surprise: Math.max(0, Math.min(100, currentEmotion.facial.surprise + (Math.random() - 0.5) * (emotionChange * 0.4))),
        neutral: Math.max(0, Math.min(100, currentEmotion.facial.neutral + (Math.random() - 0.5) * (emotionChange * 0.5)))
      },
      voice: {
        stress: Math.max(0, Math.min(100, currentEmotion.voice.stress + (Math.random() - 0.5) * (emotionChange * 0.75))),
        energy: Math.max(0, Math.min(100, currentEmotion.voice.energy + (Math.random() - 0.5) * emotionChange)),
        confidence: Math.max(0, Math.min(100, currentEmotion.voice.confidence + (Math.random() - 0.5) * (emotionChange * 0.75)))
      },
      overall: determineOverallMood({
        happiness: currentEmotion.facial.happiness,
        stress: currentEmotion.voice.stress
      })
    };

    setCurrentEmotion(newEmotion);
    setSessionEmotions(prev => [...prev, newEmotion]);
  };

  const determineOverallMood = (factors: { happiness: number; stress: number }): 'positive' | 'neutral' | 'negative' | 'critical' => {
    if (factors.stress > 80 || factors.happiness < 20) return 'critical';
    if (factors.stress > 60 || factors.happiness < 40) return 'negative';
    if (factors.happiness > 70 && factors.stress < 30) return 'positive';
    return 'neutral';
  };

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      content: inputValue,
      timestamp: new Date(),
      isBot: false,
      emotion: { ...currentEmotion }
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');

    // Generate AI response based on emotion and content
    setTimeout(() => {
      const aiResponse = generateAIResponse(inputValue, currentEmotion);
      const botMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        content: aiResponse,
        timestamp: new Date(),
        isBot: true
      };

      setMessages(prev => [...prev, botMessage]);
    }, 1000);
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
                <p className="text-sm text-muted-foreground">
                  Session time: {sessionDuration} min • {messages.length} messages
                </p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Button
                variant={isCameraOn ? "default" : "outline"}
                size="sm"
                onClick={() => setIsCameraOn(!isCameraOn)}
                className={cameraError && isCameraOn ? "border-orange-500 text-orange-500" : ""}
              >
                {isCameraOn ? <Camera className="w-4 h-4" /> : <CameraOff className="w-4 h-4" />}
                {cameraError && isCameraOn ? 'Demo Mode' : isCameraOn ? 'Camera On' : 'Camera Off'}
              </Button>
              <Button
                variant={isRecording ? "destructive" : "outline"}
                size="sm"
                onClick={() => setIsRecording(!isRecording)}
              >
                {isRecording ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                {isRecording ? 'Recording' : 'Mic Off'}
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
              />
              <Button onClick={handleSendMessage} disabled={!inputValue.trim()}>
                <Send className="w-4 h-4" />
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