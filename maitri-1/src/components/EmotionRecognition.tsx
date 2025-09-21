import { useState, useEffect, useRef } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { 
  Camera, 
  Mic, 
  Brain, 
  Heart, 
  AlertTriangle, 
  Eye,
  Volume2,
  Activity,
  Cpu,
  Zap
} from 'lucide-react';
import { EmotionData } from '../types';
import { emotionDetectionEngine } from '../utils/emotionDetectionEngine';

interface EmotionRecognitionProps {
  onEmotionDetected: (emotion: EmotionData) => void;
  isActive: boolean;
  onToggle: () => void;
}

export function EmotionRecognition({ onEmotionDetected, isActive, onToggle }: EmotionRecognitionProps) {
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

  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [analysisHistory, setAnalysisHistory] = useState<EmotionData[]>([]);
  const [modelInfo, setModelInfo] = useState<any>(null);
  const [detectionAccuracy, setDetectionAccuracy] = useState(0);
  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);

  // Initialize emotion detection engine
  useEffect(() => {
    const initializeDetection = async () => {
      if (isActive && videoRef.current) {
        try {
          await emotionDetectionEngine.initialize(videoRef.current);
          setModelInfo(emotionDetectionEngine.getModelInfo());
          setDetectionAccuracy(95); // Simulated accuracy for demo
        } catch (error) {
          console.warn('Failed to initialize emotion detection:', error);
        }
      }
    };

    initializeDetection();
  }, [isActive]);

  // Start/stop continuous emotion detection
  useEffect(() => {
    if (isActive && emotionDetectionEngine) {
      const handleEmotionDetected = (emotion: EmotionData) => {
        setCurrentEmotion(emotion);
        onEmotionDetected(emotion);
        setAnalysisHistory(prev => [...prev.slice(-9), emotion]);
        setIsAnalyzing(false);
      };

      emotionDetectionEngine.startContinuousDetection(handleEmotionDetected);
      
      return () => {
        emotionDetectionEngine.stopContinuousDetection();
      };
    }
  }, [isActive, onEmotionDetected]);

  // Setup camera stream
  useEffect(() => {
    if (isActive) {
      navigator.mediaDevices.getUserMedia({ video: true, audio: true })
        .then(stream => {
          streamRef.current = stream;
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
          }
        })
        .catch(error => {
          console.warn('Camera/microphone access denied:', error);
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
  }, [isActive]);

  const getEmotionColor = (emotion: string) => {
    switch (emotion) {
      case 'positive': return 'text-green-500';
      case 'neutral': return 'text-yellow-500';
      case 'negative': return 'text-orange-500';
      case 'critical': return 'text-red-500';
      default: return 'text-gray-500';
    }
  };

  const getEmotionIcon = (emotion: string) => {
    switch (emotion) {
      case 'positive': return '😊';
      case 'neutral': return '😐';
      case 'negative': return '😔';
      case 'critical': return '🚨';
      default: return '🤖';
    }
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Brain className="w-5 h-5 text-blue-500" />
          Multimodal Emotion Recognition
          <Badge variant={isActive ? "default" : "outline"} className="ml-auto">
            {isActive ? 'Active' : 'Inactive'}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Video Display */}
        {isActive && (
          <div className="mb-4">
            <video
              ref={videoRef}
              autoPlay
              muted
              playsInline
              className="w-full h-48 bg-black rounded-lg object-cover"
            />
            <p className="text-xs text-muted-foreground text-center mt-1">
              Real-time emotion analysis active
            </p>
          </div>
        )}

        {/* Model Information */}
        {modelInfo && (
          <div className="mb-4 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <Cpu className="w-4 h-4 text-blue-500" />
              <span className="font-medium text-sm">AI Models</span>
            </div>
            <div className="text-xs text-muted-foreground space-y-1">
              <div><strong>Facial:</strong> {modelInfo.facialModel}</div>
              <div><strong>Voice:</strong> {modelInfo.voiceModel}</div>
              <div><strong>Memory:</strong> {modelInfo.memoryUsage}</div>
              <div className="flex items-center gap-2">
                <Zap className="w-3 h-3" />
                <span>Accuracy: {detectionAccuracy}%</span>
              </div>
            </div>
          </div>
        )}

        {/* Control */}
        <div className="flex items-center justify-between">
          <Button
            onClick={onToggle}
            variant={isActive ? "destructive" : "default"}
            className="flex items-center gap-2"
          >
            {isActive ? (
              <>
                <AlertTriangle className="w-4 h-4" />
                Stop Analysis
              </>
            ) : (
              <>
                <Camera className="w-4 h-4" />
                Start Analysis
              </>
            )}
          </Button>
          
          {isAnalyzing && (
            <div className="flex items-center gap-2 text-blue-500">
              <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
              <span className="text-sm">Analyzing...</span>
            </div>
          )}
        </div>

        {/* Current Emotion Display */}
        <div className="grid grid-cols-2 gap-4">
          {/* Overall Mood */}
          <div className="text-center p-4 bg-slate-100 dark:bg-slate-800 rounded-lg">
            <div className="text-3xl mb-2">{getEmotionIcon(currentEmotion.overall)}</div>
            <div className={`font-semibold ${getEmotionColor(currentEmotion.overall)}`}>
              {currentEmotion.overall.toUpperCase()}
            </div>
            <div className="text-sm text-muted-foreground">Overall Mood</div>
          </div>

          {/* Stress Level */}
          <div className="text-center p-4 bg-slate-100 dark:bg-slate-800 rounded-lg">
            <div className="text-3xl mb-2">⚡</div>
            <div className={`font-semibold ${
              currentEmotion.voice.stress > 70 ? 'text-red-500' :
              currentEmotion.voice.stress > 40 ? 'text-orange-500' : 'text-green-500'
            }`}>
              {Math.round(currentEmotion.voice.stress)}%
            </div>
            <div className="text-sm text-muted-foreground">Stress Level</div>
          </div>
        </div>

        {/* Detailed Analysis */}
        <div className="space-y-4">
          {/* Facial Expression Analysis */}
          <div>
            <h4 className="font-medium mb-3 flex items-center gap-2">
              <Eye className="w-4 h-4" />
              Facial Expression Analysis
            </h4>
            <div className="space-y-2">
              {Object.entries(currentEmotion.facial).map(([emotion, value]) => (
                <div key={emotion}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="capitalize">{emotion}</span>
                    <span>{Math.round(value)}%</span>
                  </div>
                  <Progress value={value} className="h-2" />
                </div>
              ))}
            </div>
          </div>

          {/* Voice Analysis */}
          <div>
            <h4 className="font-medium mb-3 flex items-center gap-2">
              <Volume2 className="w-4 h-4" />
              Voice Analysis
            </h4>
            <div className="space-y-2">
              {Object.entries(currentEmotion.voice).map(([metric, value]) => (
                <div key={metric}>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="capitalize">{metric}</span>
                    <span>{Math.round(value)}%</span>
                  </div>
                  <Progress 
                    value={value} 
                    className={`h-2 ${
                      metric === 'stress' && value > 70 ? '[&>div]:bg-red-500' : ''
                    }`}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Analysis History */}
        {analysisHistory.length > 0 && (
          <div>
            <h4 className="font-medium mb-3 flex items-center gap-2">
              <Activity className="w-4 h-4" />
              Recent Analysis
            </h4>
            <div className="flex gap-2 overflow-x-auto pb-2">
              {analysisHistory.slice(-5).map((emotion, index) => (
                <div
                  key={index}
                  className={`flex-shrink-0 p-2 rounded-lg border text-center min-w-[60px] ${
                    emotion.overall === 'positive' ? 'bg-green-100 border-green-300' :
                    emotion.overall === 'negative' ? 'bg-orange-100 border-orange-300' :
                    emotion.overall === 'critical' ? 'bg-red-100 border-red-300' :
                    'bg-yellow-100 border-yellow-300'
                  }`}
                >
                  <div className="text-lg">{getEmotionIcon(emotion.overall)}</div>
                  <div className="text-xs font-medium">{emotion.overall}</div>
                  <div className="text-xs text-muted-foreground">
                    {Math.round(emotion.voice.stress)}%
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Critical Alert */}
        {currentEmotion.overall === 'critical' && (
          <div className="bg-red-100 border border-red-300 rounded-lg p-3">
            <div className="flex items-center gap-2 text-red-700">
              <AlertTriangle className="w-4 h-4" />
              <span className="font-medium">Critical Alert</span>
            </div>
            <p className="text-sm text-red-600 mt-1">
              High stress levels detected. Consider using breathing exercises or contacting support.
            </p>
          </div>
        )}

        {/* Tips */}
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
          <p className="text-blue-800 text-sm">
            <strong>💡 Tip:</strong> This emotion recognition system uses advanced AI to analyze your facial expressions 
            and voice patterns, helping Maitri provide more personalized mental health support.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
