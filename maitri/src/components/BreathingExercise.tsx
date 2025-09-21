import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Progress } from './ui/progress';
import { Heart, Play, Pause, RotateCcw, X } from 'lucide-react';

interface BreathingExerciseProps {
  onClose: () => void;
}

type Phase = 'inhale' | 'hold' | 'exhale' | 'pause';

export function BreathingExercise({ onClose }: BreathingExerciseProps) {
  const [isRunning, setIsRunning] = useState(false);
  const [currentPhase, setCurrentPhase] = useState<Phase>('inhale');
  const [progress, setProgress] = useState(0);
  const [cycle, setCycle] = useState(0);
  const [totalTime, setTotalTime] = useState(0);

  // Breathing pattern: 4-7-8 technique (inhale 4s, hold 7s, exhale 8s)
  const pattern = {
    inhale: 4,
    hold: 7,
    exhale: 8,
    pause: 1
  };

  const totalCycleTime = Object.values(pattern).reduce((sum, time) => sum + time, 0);

  useEffect(() => {
    let interval: number;
    
    if (isRunning) {
      interval = setInterval(() => {
        setProgress(prev => {
          const newProgress = prev + (100 / (pattern[currentPhase] * 10));
          
          if (newProgress >= 100) {
            // Move to next phase
            const phases: Phase[] = ['inhale', 'hold', 'exhale', 'pause'];
            const currentIndex = phases.indexOf(currentPhase);
            const nextPhase = phases[(currentIndex + 1) % phases.length];
            
            setCurrentPhase(nextPhase);
            
            if (nextPhase === 'inhale') {
              setCycle(prev => prev + 1);
            }
            
            return 0;
          }
          
          return newProgress;
        });
        
        setTotalTime(prev => prev + 0.1);
      }, 100);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRunning, currentPhase, pattern]);

  const handleStart = () => {
    setIsRunning(true);
  };

  const handlePause = () => {
    setIsRunning(false);
  };

  const handleReset = () => {
    setIsRunning(false);
    setCurrentPhase('inhale');
    setProgress(0);
    setCycle(0);
    setTotalTime(0);
  };

  const getPhaseInstruction = () => {
    switch (currentPhase) {
      case 'inhale':
        return 'Breathe in slowly through your nose';
      case 'hold':
        return 'Hold your breath gently';
      case 'exhale':
        return 'Exhale slowly through your mouth';
      case 'pause':
        return 'Rest and prepare for the next breath';
    }
  };

  const getPhaseColor = () => {
    switch (currentPhase) {
      case 'inhale':
        return 'from-blue-500 to-cyan-500';
      case 'hold':
        return 'from-purple-500 to-blue-500';
      case 'exhale':
        return 'from-green-500 to-teal-500';
      case 'pause':
        return 'from-gray-500 to-gray-600';
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 z-50">
      <Card className="w-full max-w-md max-h-[90vh] overflow-y-auto bg-black/20 backdrop-blur-sm border-white/10 soft-glow modal-mobile">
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
            <Heart className="w-5 h-5 text-pink-400" />
            Calming Breath
          </CardTitle>
          <p className="text-blue-200 text-sm">
            4-7-8 breathing technique for deep relaxation
          </p>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Breathing Visualization */}
          <div className="flex items-center justify-center">
            <div className="relative">
              <div 
                className={`w-32 h-32 rounded-full bg-gradient-to-br ${getPhaseColor()} transition-all duration-1000 ease-in-out ${
                  currentPhase === 'inhale' ? 'scale-110' : 
                  currentPhase === 'hold' ? 'scale-110' :
                  currentPhase === 'exhale' ? 'scale-90' : 'scale-100'
                } ${isRunning ? 'animate-pulse' : ''}`}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="text-2xl font-bold text-white capitalize">
                    {currentPhase}
                  </div>
                  <div className="text-sm text-white/70">
                    {pattern[currentPhase]}s
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="space-y-2">
            <div className="flex justify-between text-sm text-blue-200">
              <span>Progress</span>
              <span>{Math.round(progress)}%</span>
            </div>
            <Progress value={progress} className="h-2" />
          </div>

          {/* Instructions */}
          <div className="text-center">
            <p className="text-white font-medium mb-2">
              {getPhaseInstruction()}
            </p>
            <p className="text-blue-200 text-sm">
              Follow the circle's rhythm and breathe naturally
            </p>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-white">{cycle}</div>
              <div className="text-xs text-blue-200">Cycles</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-white">
                {Math.floor(totalTime / 60)}:{(totalTime % 60).toFixed(0).padStart(2, '0')}
              </div>
              <div className="text-xs text-blue-200">Time</div>
            </div>
          </div>

          {/* Controls */}
          <div className="flex justify-center gap-3">
            {!isRunning ? (
              <Button
                onClick={handleStart}
                className="bg-green-600 hover:bg-green-700 text-white"
              >
                <Play className="w-4 h-4 mr-2" />
                Start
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
          </div>

          {/* Tips */}
          <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-3">
            <p className="text-blue-300 text-xs">
              💡 <strong>Tip:</strong> This 4-7-8 technique helps activate your parasympathetic nervous system, 
              promoting calm and reducing stress. Perfect for astronauts dealing with mission pressure.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}