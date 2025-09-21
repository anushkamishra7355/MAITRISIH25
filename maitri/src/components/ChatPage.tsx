import { useState, useRef, useEffect } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { ScrollArea } from './ui/scroll-area';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Send, Mic, MicOff, Camera, CameraOff, Brain, Heart, AlertTriangle, Video, VideoOff } from 'lucide-react';
import { ChatMessage, EmotionData } from '../types';
import { BreathingExercise } from './BreathingExercise';
import { MeditationGuide } from './MeditationGuide';
import { EmergencyContact } from './EmergencyContact';
import { EmotionRecognition } from './EmotionRecognition';
import { PsychologicalCompanion } from './PsychologicalCompanion';
import { aiResponseGenerator } from '../utils/aiResponseGenerator';
import { criticalIssueDetector, CriticalIssue } from '../utils/criticalIssueDetector';

export function ChatPage() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      content: "Hello! I'm Maitri, your AI mental health companion. How are you feeling today?",
      timestamp: new Date(),
      isBot: true
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isRecording, setIsRecording] = useState(false);
  const [isCameraOn, setIsCameraOn] = useState(false);
  const [isVideoOn, setIsVideoOn] = useState(false);
  const [showBreathingExercise, setShowBreathingExercise] = useState(false);
  const [showMeditationGuide, setShowMeditationGuide] = useState(false);
  const [showEmergencyContact, setShowEmergencyContact] = useState(false);
  const [isEmotionRecognitionActive, setIsEmotionRecognitionActive] = useState(false);
  const [sessionStartTime] = useState(new Date());
  const [criticalIssues, setCriticalIssues] = useState<CriticalIssue[]>([]);
  const [showCriticalAlert, setShowCriticalAlert] = useState(false);
  const [currentEmotion, setCurrentEmotion] = useState<EmotionData>({
    facial: {
      happiness: 65,
      sadness: 10,
      anger: 5,
      fear: 8,
      surprise: 7,
      neutral: 55
    },
    voice: {
      stress: 25,
      energy: 70,
      confidence: 80
    },
    overall: 'positive'
  });
  
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages]);

  // Camera functionality
  useEffect(() => {
    if (isCameraOn && isVideoOn) {
      navigator.mediaDevices.getUserMedia({ video: true, audio: false })
        .then((stream) => {
          streamRef.current = stream;
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
          }
        })
        .catch((error) => {
          console.error('Error accessing camera:', error);
          setIsCameraOn(false);
          setIsVideoOn(false);
        });
    } else {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
        streamRef.current = null;
      }
    }

    return () => {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach(track => track.stop());
      }
    };
  }, [isCameraOn, isVideoOn]);

  // Critical issue detection
  useEffect(() => {
    if (!isEmotionRecognitionActive) return;

    const checkForCriticalIssues = () => {
      const sessionDuration = (Date.now() - sessionStartTime.getTime()) / 1000 / 60; // minutes
      const messageHistory = messages.map(m => m.content);
      
      const criticalIssue = criticalIssueDetector.analyzeForCriticalIssues(
        currentEmotion,
        undefined, // assessmentData would be passed here in a real implementation
        messageHistory,
        sessionDuration
      );

      if (criticalIssue) {
        setCriticalIssues(prev => [...prev, criticalIssue]);
        setShowCriticalAlert(true);
        
        // Auto-trigger emergency contact for severe issues
        if (criticalIssue.severity === 'emergency') {
          setShowEmergencyContact(true);
        }
      }
    };

    const interval = setInterval(checkForCriticalIssues, 10000); // Check every 10 seconds
    checkForCriticalIssues(); // Initial check

    return () => clearInterval(interval);
  }, [currentEmotion, messages, isEmotionRecognitionActive, sessionStartTime]);

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    const userMessage: ChatMessage = {
      id: Date.now().toString(),
      content: inputValue,
      timestamp: new Date(),
      isBot: false,
      emotion: currentEmotion
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');

    // Generate adaptive AI response
    setTimeout(() => {
      const sessionDuration = (Date.now() - sessionStartTime.getTime()) / 1000 / 60; // minutes
      const messageHistory = messages.map(m => m.content);
      
      const context = {
        currentEmotion,
        messageHistory,
        sessionDuration,
        userStressLevel: currentEmotion.voice.stress
      };

      const aiResponse = aiResponseGenerator.generateResponse(inputValue, context);

      const botMessage: ChatMessage = {
        id: (Date.now() + 1).toString(),
        content: aiResponse,
        timestamp: new Date(),
        isBot: true
      };

      setMessages(prev => [...prev, botMessage]);
    }, 1000);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const getEmotionColor = (emotion: string) => {
    switch (emotion) {
      case 'positive': return 'bg-green-500';
      case 'neutral': return 'bg-yellow-500';
      case 'negative': return 'bg-orange-500';
      case 'critical': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <>
      <div className="flex-1 flex h-screen bg-background">
        {/* Main Chat Area */}
        <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <div className="bg-card border-b border-border p-4 header-mobile">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Avatar className="w-10 h-10">
                <AvatarFallback className="bg-blue-500 text-white">
                  <Brain className="w-5 h-5" />
                </AvatarFallback>
              </Avatar>
              <div>
                <h2 className="font-semibold">Maitri</h2>
                <p className="text-sm text-muted-foreground">Mental Health Support</p>
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Button
                variant={isVideoOn ? "default" : "outline"}
                size="sm"
                onClick={() => {
                  setIsVideoOn(!isVideoOn);
                  if (!isVideoOn) {
                    setIsCameraOn(true);
                  }
                }}
                title={isVideoOn ? "Turn off video" : "Turn on video"}
              >
                {isVideoOn ? <Video className="w-4 h-4" /> : <VideoOff className="w-4 h-4" />}
              </Button>
              <Button
                variant={isCameraOn ? "default" : "outline"}
                size="sm"
                onClick={() => {
                  setIsCameraOn(!isCameraOn);
                  if (!isCameraOn) {
                    setIsVideoOn(false);
                  }
                }}
                title={isCameraOn ? "Turn off camera" : "Turn on camera"}
              >
                {isCameraOn ? <Camera className="w-4 h-4" /> : <CameraOff className="w-4 h-4" />}
              </Button>
              <Button
                variant={isRecording ? "destructive" : "outline"}
                size="sm"
                onClick={() => setIsRecording(!isRecording)}
                title={isRecording ? "Stop recording" : "Start recording"}
              >
                {isRecording ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              </Button>
            </div>
          </div>
        </div>

        {/* Video Display */}
        {isVideoOn && isCameraOn && (
          <div className="bg-card border-b border-border p-4">
            <div className="max-w-md mx-auto">
              <video
                ref={videoRef}
                autoPlay
                muted
                playsInline
                className="w-full h-48 bg-black rounded-lg object-cover"
              />
              <p className="text-sm text-muted-foreground text-center mt-2">
                Real-time emotion analysis active
              </p>
            </div>
          </div>
        )}

        {/* Messages */}
        <ScrollArea className="flex-1 p-4 content-mobile chat-mobile scroll-mobile">
          <div className="space-y-4 max-w-4xl mx-auto">
            {messages.map((message) => (
              <div
                key={message.id}
                className={`flex gap-3 ${message.isBot ? 'justify-start' : 'justify-end'}`}
              >
                {message.isBot && (
                  <Avatar className="w-8 h-8 mt-1">
                    <AvatarFallback className="bg-blue-500 text-white">
                      <Brain className="w-4 h-4" />
                    </AvatarFallback>
                  </Avatar>
                )}
                
                <div className={`max-w-2xl message-mobile ${message.isBot ? 'text-left' : 'text-right'}`}>
                  <Card className={`${
                    message.isBot 
                      ? 'bg-secondary' 
                      : 'bg-primary text-primary-foreground'
                  }`}>
                    <CardContent className="p-3">
                      <p>{message.content}</p>
                      <p className={`text-xs mt-2 ${
                        message.isBot ? 'text-muted-foreground' : 'text-primary-foreground/70'
                      }`}>
                        {message.timestamp.toLocaleTimeString()}
                      </p>
                    </CardContent>
                  </Card>
                  
                  {message.emotion && (
                    <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
                      <Heart className="w-3 h-3" />
                      <span>Mood: {message.emotion.overall}</span>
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
                  <Avatar className="w-8 h-8 mt-1">
                    <AvatarFallback>U</AvatarFallback>
                  </Avatar>
                )}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>
        </ScrollArea>

        {/* Input Area */}
        <div className="bg-card border-t border-border p-4">
          <div className="max-w-4xl mx-auto">
            <div className="flex gap-2">
              <Input
                placeholder="Share your thoughts and feelings..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyPress={handleKeyPress}
                className="flex-1 input-mobile"
              />
              <Button onClick={handleSendMessage} disabled={!inputValue.trim()}>
                <Send className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Quick Actions - Floating Bottom Bar */}
        <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-card border-t border-border p-4 z-40 nav-mobile">
          <div className="flex justify-around">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowBreathingExercise(true)}
              className="flex flex-col items-center gap-1 h-auto py-2 px-3 btn-mobile touch-target"
            >
              <Heart className="w-4 h-4" />
              <span className="text-xs">Breathing</span>
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                console.log('Meditation button clicked, setting showMeditationGuide to true');
                setShowMeditationGuide(true);
              }}
              className="flex flex-col items-center gap-1 h-auto py-2 px-3 btn-mobile touch-target"
            >
              <Brain className="w-4 h-4" />
              <span className="text-xs">Meditation</span>
            </Button>
            <Button
              variant="outline"
              size="sm"
              onClick={() => {
                console.log('Emergency button clicked, setting showEmergencyContact to true');
                setShowEmergencyContact(true);
              }}
              className="flex flex-col items-center gap-1 h-auto py-2 px-3 btn-mobile touch-target"
            >
              <AlertTriangle className="w-4 h-4" />
              <span className="text-xs">Emergency</span>
            </Button>
            <Button
              variant={isEmotionRecognitionActive ? "default" : "outline"}
              size="sm"
              onClick={() => setIsEmotionRecognitionActive(!isEmotionRecognitionActive)}
              className="flex flex-col items-center gap-1 h-auto py-2 px-3 btn-mobile touch-target"
            >
              <Camera className="w-4 h-4" />
              <span className="text-xs">Emotion</span>
            </Button>
          </div>
        </div>

        {/* Emotion Monitoring Sidebar */}
        <div className="hidden lg:block w-80 bg-card border-l border-border p-4 space-y-6 overflow-y-auto">
        <div>
          <h3 className="font-semibold mb-4 flex items-center gap-2">
            <Brain className="w-5 h-5" />
            Real-time Emotion Analysis
          </h3>
          
          {/* Overall Status */}
          <Card className="mb-4">
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-medium">Overall Mood</span>
                <Badge className={`${getEmotionColor(currentEmotion.overall)} text-white border-0`}>
                  {currentEmotion.overall}
                </Badge>
              </div>
              {currentEmotion.overall === 'critical' && (
                <div className="flex items-center gap-2 text-red-500 text-sm">
                  <AlertTriangle className="w-4 h-4" />
                  <span>Alert triggered for ground crew</span>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Facial Expression Analysis */}
          <Card className="mb-4">
            <CardContent className="p-4">
              <h4 className="font-medium mb-3">Facial Expression</h4>
              <div className="space-y-3">
                {Object.entries(currentEmotion.facial).map(([emotion, value]) => (
                  <div key={emotion}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="capitalize">{emotion}</span>
                      <span>{value}%</span>
                    </div>
                    <Progress value={value} className="h-2 progress-mobile" />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Voice Analysis */}
          <Card>
            <CardContent className="p-4">
              <h4 className="font-medium mb-3">Voice Analysis</h4>
              <div className="space-y-3">
                {Object.entries(currentEmotion.voice).map(([metric, value]) => (
                  <div key={metric}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="capitalize">{metric}</span>
                      <span>{value}%</span>
                    </div>
                    <Progress 
                      value={value} 
                      className={`h-2 progress-mobile ${
                        metric === 'stress' && value > 70 ? '[&>div]:bg-red-500' : ''
                      }`}
                    />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Emotion Recognition */}
        <div className="mb-6">
          <EmotionRecognition
            onEmotionDetected={setCurrentEmotion}
            isActive={isEmotionRecognitionActive}
            onToggle={() => setIsEmotionRecognitionActive(!isEmotionRecognitionActive)}
          />
        </div>

        {/* Psychological Companion */}
        <div className="mb-6">
          <PsychologicalCompanion
            currentEmotion={currentEmotion}
            isActive={isEmotionRecognitionActive}
          />
        </div>

        {/* Quick Actions */}
        <div>
          <h4 className="font-medium mb-3">Quick Support</h4>
          <div className="space-y-2">
            <Button 
              variant="outline" 
              size="sm" 
              className="w-full justify-start"
              onClick={() => setShowBreathingExercise(true)}
            >
              <Heart className="w-4 h-4 mr-2" />
              Breathing Exercise
            </Button>
            <Button 
              variant="outline" 
              size="sm" 
              className="w-full justify-start"
              onClick={() => setShowMeditationGuide(true)}
            >
              <Brain className="w-4 h-4 mr-2" />
              Meditation Guide
            </Button>
            <Button 
              variant="outline" 
              size="sm" 
              className="w-full justify-start"
              onClick={() => setShowEmergencyContact(true)}
            >
              <AlertTriangle className="w-4 h-4 mr-2" />
              Emergency Contact
            </Button>
          </div>
        </div>
        </div>
      </div>

      {/* Critical Alert */}
      {showCriticalAlert && criticalIssues.length > 0 && (
        <div className="fixed inset-0 bg-red-500/20 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <Card className="w-full max-w-md bg-red-50 border-red-200">
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-red-800">
                <AlertTriangle className="w-5 h-5" />
                Critical Alert
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-red-700">
                <p className="font-medium mb-2">
                  {criticalIssues[criticalIssues.length - 1].description}
                </p>
                <div className="text-sm">
                  <strong>Severity:</strong> {criticalIssues[criticalIssues.length - 1].severity.toUpperCase()}
                </div>
                <div className="text-sm">
                  <strong>Type:</strong> {criticalIssues[criticalIssues.length - 1].type.replace('_', ' ')}
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="font-medium text-sm text-red-800">Recommended Actions:</div>
                <ul className="text-sm text-red-700 space-y-1">
                  {criticalIssues[criticalIssues.length - 1].recommendedActions.slice(0, 3).map((action, index) => (
                    <li key={index} className="flex items-start gap-2">
                      <span className="text-red-500">•</span>
                      <span>{action}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex gap-2">
                <Button
                  onClick={() => setShowEmergencyContact(true)}
                  className="bg-red-600 hover:bg-red-700 text-white flex-1"
                >
                  Emergency Contact
                </Button>
                <Button
                  onClick={() => setShowCriticalAlert(false)}
                  variant="outline"
                  className="border-red-300 text-red-700 hover:bg-red-50"
                >
                  Acknowledge
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Modals */}
      {showBreathingExercise && (
        <BreathingExercise onClose={() => setShowBreathingExercise(false)} />
      )}
      {showMeditationGuide && (
        <MeditationGuide onClose={() => setShowMeditationGuide(false)} />
      )}
      {showEmergencyContact && (
        <EmergencyContact onClose={() => setShowEmergencyContact(false)} />
      )}
      
      {/* Debug Info */}
      {process.env.NODE_ENV === 'development' && (
        <div className="fixed top-20 right-4 bg-black/80 text-white p-2 text-xs z-[200]">
          <div>showMeditationGuide: {showMeditationGuide.toString()}</div>
          <div>showEmergencyContact: {showEmergencyContact.toString()}</div>
          <div>showBreathingExercise: {showBreathingExercise.toString()}</div>
        </div>
      )}
    </>
  );
}