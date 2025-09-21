import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Progress } from './ui/progress';
import { Play, Pause, RotateCcw, X, Brain, Moon, Sparkles } from 'lucide-react';

interface MeditationGuideProps {
  onClose: () => void;
}

type MeditationType = 'mindfulness' | 'body-scan' | 'breathing' | 'visualization';
type Phase = 'preparation' | 'meditation' | 'completion';

export function MeditationGuide({ onClose }: MeditationGuideProps) {
  const [isRunning, setIsRunning] = useState(false);
  const [currentType, setCurrentType] = useState<MeditationType>('mindfulness');
  const [currentPhase, setCurrentPhase] = useState<Phase>('preparation');
  const [progress, setProgress] = useState(0);
  const [timeElapsed, setTimeElapsed] = useState(0);
  const [totalDuration, setTotalDuration] = useState(300); // 5 minutes default

  const meditationTypes = {
    mindfulness: {
      name: 'Mindfulness Meditation',
      description: 'Focus on present moment awareness',
      duration: 300,
      icon: Brain,
      color: 'from-blue-500 to-cyan-500'
    },
    'body-scan': {
      name: 'Body Scan',
      description: 'Progressive relaxation through body awareness',
      duration: 600,
      icon: Moon,
      color: 'from-purple-500 to-indigo-500'
    },
    breathing: {
      name: 'Breathing Meditation',
      description: 'Focus on breath patterns and rhythm',
      duration: 240,
      icon: Sparkles,
      color: 'from-green-500 to-teal-500'
    },
    visualization: {
      name: 'Space Visualization',
      description: 'Guided imagery of peaceful space scenes',
      duration: 480,
      icon: Sparkles,
      color: 'from-pink-500 to-rose-500'
    }
  };

  const currentMeditation = meditationTypes[currentType];

  useEffect(() => {
    let interval: number;
    
    if (isRunning && currentPhase === 'meditation') {
      interval = setInterval(() => {
        setTimeElapsed(prev => {
          const newTime = prev + 1;
          const newProgress = (newTime / totalDuration) * 100;
          
          if (newProgress >= 100) {
            setCurrentPhase('completion');
            setIsRunning(false);
            return totalDuration;
          }
          
          setProgress(newProgress);
          return newTime;
        });
      }, 1000);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRunning, currentPhase, totalDuration]);

  const handleStart = () => {
    setCurrentPhase('meditation');
    setIsRunning(true);
    setTimeElapsed(0);
    setProgress(0);
  };

  const handlePause = () => {
    setIsRunning(false);
  };

  const handleReset = () => {
    setIsRunning(false);
    setCurrentPhase('preparation');
    setTimeElapsed(0);
    setProgress(0);
  };

  const handleTypeChange = (type: MeditationType) => {
    setCurrentType(type);
    setTotalDuration(meditationTypes[type].duration);
    handleReset();
  };

  const getPhaseInstruction = () => {
    switch (currentPhase) {
      case 'preparation':
        return 'Choose your meditation type and get comfortable. Find a quiet space and sit or lie down comfortably.';
      case 'meditation':
        return getMeditationInstruction();
      case 'completion':
        return 'Meditation complete! Take a moment to notice how you feel. Gently return your attention to the present moment.';
    }
  };

  const getMeditationInstruction = () => {
    switch (currentType) {
      case 'mindfulness':
        return 'Focus on your breath. When your mind wanders, gently return your attention to your breathing.';
      case 'body-scan':
        return 'Starting from your toes, slowly scan up through your body, noticing any tension and allowing it to release.';
      case 'breathing':
        return 'Breathe naturally and count each breath. When you reach 10, start over. If you lose count, begin again.';
      case 'visualization':
        return 'Imagine yourself floating peacefully in space, surrounded by stars. Feel the vastness and tranquility.';
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const Icon = currentMeditation.icon;

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 z-50">
      <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-black/20 backdrop-blur-sm border-white/10 soft-glow modal-mobile">
        <CardHeader className="text-center relative">
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="absolute top-2 right-2 text-white hover:bg-white/10"
          >
            <X className="w-4 h-4" />
          </Button>
          <CardTitle className="text-white flex items-center justify-center gap-2">
            <Icon className="w-5 h-5 text-blue-400" />
            Meditation Guide
          </CardTitle>
          <p className="text-blue-200 text-sm">
            Choose your meditation practice for mental wellness
          </p>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Meditation Type Selection */}
          {currentPhase === 'preparation' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {Object.entries(meditationTypes).map(([type, config]) => {
                const TypeIcon = config.icon;
                return (
                  <Button
                    key={type}
                    variant={currentType === type ? "default" : "outline"}
                    className={`h-auto p-4 flex flex-col items-center gap-2 ${
                      currentType === type 
                        ? 'bg-blue-600 hover:bg-blue-700' 
                        : 'bg-white/10 border-white/20 text-white hover:bg-white/20'
                    }`}
                    onClick={() => handleTypeChange(type as MeditationType)}
                  >
                    <TypeIcon className="w-6 h-6" />
                    <div className="text-center">
                      <div className="font-medium">{config.name}</div>
                      <div className="text-xs opacity-80">{config.description}</div>
                      <div className="text-xs opacity-60">{formatTime(config.duration)}</div>
                    </div>
                  </Button>
                );
              })}
            </div>
          )}

          {/* Meditation Visualization */}
          {currentPhase === 'meditation' && (
            <div className="flex items-center justify-center">
              <div className="relative">
                <div 
                  className={`w-40 h-40 rounded-full bg-gradient-to-br ${currentMeditation.color} transition-all duration-2000 ease-in-out ${
                    isRunning ? 'animate-pulse scale-105' : 'scale-100'
                  }`}
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-white capitalize">
                      {currentType.replace('-', ' ')}
                    </div>
                    <div className="text-sm text-white/70">
                      {formatTime(timeElapsed)} / {formatTime(totalDuration)}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Progress Bar */}
          {currentPhase === 'meditation' && (
            <div className="space-y-2">
              <div className="flex justify-between text-sm text-blue-200">
                <span>Progress</span>
                <span>{Math.round(progress)}%</span>
              </div>
              <Progress value={progress} className="h-3" />
            </div>
          )}

          {/* Instructions */}
          <div className="text-center">
            <p className="text-white font-medium mb-2">
              {getPhaseInstruction()}
            </p>
            {currentPhase === 'preparation' && (
              <p className="text-blue-200 text-sm">
                Select a meditation type that resonates with you today
              </p>
            )}
            {currentPhase === 'meditation' && (
              <p className="text-blue-200 text-sm">
                Follow the guidance and let your mind settle naturally
              </p>
            )}
          </div>

          {/* Stats */}
          {currentPhase === 'meditation' && (
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-white">{formatTime(timeElapsed)}</div>
                <div className="text-xs text-blue-200">Elapsed</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-white">{formatTime(totalDuration - timeElapsed)}</div>
                <div className="text-xs text-blue-200">Remaining</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-white">{Math.round(progress)}%</div>
                <div className="text-xs text-blue-200">Complete</div>
              </div>
            </div>
          )}

          {/* Controls */}
          <div className="flex justify-center gap-3">
            {currentPhase === 'preparation' && (
              <Button
                onClick={handleStart}
                className="bg-green-600 hover:bg-green-700 text-white"
              >
                <Play className="w-4 h-4 mr-2" />
                Start Meditation
              </Button>
            )}
            
            {currentPhase === 'meditation' && (
              <>
                {!isRunning ? (
                  <Button
                    onClick={handleStart}
                    className="bg-green-600 hover:bg-green-700 text-white"
                  >
                    <Play className="w-4 h-4 mr-2" />
                    Resume
                  </Button>
                ) : (
                  <Button
                    onClick={handlePause}
                    className="bg-orange-600 hover:bg-orange-700 text-white"
                  >
                    <Pause className="w-4 h-4 mr-2" />
                    Pause
                  </Button>
                )}
                
                <Button
                  onClick={handleReset}
                  variant="outline"
                  className="bg-white/10 border-white/20 text-white hover:bg-white/20"
                >
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Reset
                </Button>
              </>
            )}

            {currentPhase === 'completion' && (
              <Button
                onClick={handleReset}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                <RotateCcw className="w-4 h-4 mr-2" />
                New Session
              </Button>
            )}
          </div>

          {/* Tips */}
          <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-3">
            <p className="text-blue-300 text-xs">
              💡 <strong>Tip:</strong> Regular meditation practice can help astronauts manage stress, 
              improve focus, and maintain emotional balance during long missions. Even 5 minutes daily makes a difference.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
