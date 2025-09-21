import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { 
  Moon, 
  Sun, 
  Clock, 
  Activity, 
  Heart, 
  Brain, 
  Zap, 
  TrendingUp, 
  TrendingDown,
  AlertTriangle,
  CheckCircle,
  Play,
  Pause,
  RotateCcw,
  Calendar,
  BarChart3
} from 'lucide-react';

interface SleepSession {
  id: string;
  startTime: Date;
  endTime: Date;
  duration: number; // minutes
  quality: number; // 1-100
  deepSleep: number; // minutes
  lightSleep: number; // minutes
  remSleep: number; // minutes
  awakenings: number;
  heartRateAvg: number;
  heartRateVariability: number;
  spaceFactors: {
    lightExposure: number; // 1-100
    noiseLevel: number; // 1-100
    temperature: number; // celsius
    humidity: number; // percentage
    radiationLevel: number; // mSv
    fluidShift: number; // percentage
  };
  sleepStages: {
    stage1: number; // minutes
    stage2: number; // minutes
    stage3: number; // minutes
    rem: number; // minutes
    awake: number; // minutes
  };
}

interface SleepGoals {
  targetDuration: number; // hours
  targetQuality: number; // 1-100
  targetDeepSleep: number; // percentage
  targetRemSleep: number; // percentage
  maxAwakenings: number;
}

export function SleepQualityAnalyzer() {
  const [currentSession, setCurrentSession] = useState<SleepSession | null>(null);
  const [isSleeping, setIsSleeping] = useState(false);
  const [sleepHistory, setSleepHistory] = useState<SleepSession[]>([]);
  const [sleepGoals, setSleepGoals] = useState<SleepGoals>({
    targetDuration: 8,
    targetQuality: 80,
    targetDeepSleep: 20,
    targetRemSleep: 25,
    maxAwakenings: 3
  });
  const [sleepMetrics, setSleepMetrics] = useState({
    averageDuration: 0,
    averageQuality: 0,
    sleepEfficiency: 0,
    consistencyScore: 0
  });

  useEffect(() => {
    loadSleepData();
    calculateSleepMetrics();
  }, [sleepHistory]);

  const loadSleepData = () => {
    // Simulate loading sleep history
    const history: SleepSession[] = [
      {
        id: '1',
        startTime: new Date(Date.now() - 24 * 60 * 60 * 1000),
        endTime: new Date(Date.now() - 16 * 60 * 60 * 1000),
        duration: 480, // 8 hours
        quality: 85,
        deepSleep: 96, // 20%
        lightSleep: 240, // 50%
        remSleep: 120, // 25%
        awakenings: 2,
        heartRateAvg: 55,
        heartRateVariability: 45,
        spaceFactors: {
          lightExposure: 15,
          noiseLevel: 25,
          temperature: 22,
          humidity: 45,
          radiationLevel: 0.5,
          fluidShift: 5
        },
        sleepStages: {
          stage1: 24,
          stage2: 240,
          stage3: 96,
          rem: 120,
          awake: 0
        }
      },
      {
        id: '2',
        startTime: new Date(Date.now() - 48 * 60 * 60 * 1000),
        endTime: new Date(Date.now() - 40 * 60 * 60 * 1000),
        duration: 420, // 7 hours
        quality: 75,
        deepSleep: 84, // 20%
        lightSleep: 210, // 50%
        remSleep: 105, // 25%
        awakenings: 4,
        heartRateAvg: 58,
        heartRateVariability: 42,
        spaceFactors: {
          lightExposure: 30,
          noiseLevel: 40,
          temperature: 24,
          humidity: 50,
          radiationLevel: 0.6,
          fluidShift: 8
        },
        sleepStages: {
          stage1: 21,
          stage2: 210,
          stage3: 84,
          rem: 105,
          awake: 0
        }
      }
    ];
    setSleepHistory(history);
  };

  const calculateSleepMetrics = () => {
    if (sleepHistory.length === 0) return;

    const avgDuration = sleepHistory.reduce((sum, session) => sum + session.duration, 0) / sleepHistory.length;
    const avgQuality = sleepHistory.reduce((sum, session) => sum + session.quality, 0) / sleepHistory.length;
    
    // Calculate sleep efficiency (time asleep / time in bed)
    const avgEfficiency = sleepHistory.reduce((sum, session) => {
      const timeInBed = session.endTime.getTime() - session.startTime.getTime();
      const timeAsleep = session.duration * 60 * 1000;
      return sum + (timeAsleep / timeInBed) * 100;
    }, 0) / sleepHistory.length;

    // Calculate consistency (standard deviation of sleep times)
    const durations = sleepHistory.map(session => session.duration);
    const mean = durations.reduce((sum, duration) => sum + duration, 0) / durations.length;
    const variance = durations.reduce((sum, duration) => sum + Math.pow(duration - mean, 2), 0) / durations.length;
    const consistencyScore = Math.max(0, 100 - Math.sqrt(variance));

    setSleepMetrics({
      averageDuration: avgDuration,
      averageQuality: avgQuality,
      sleepEfficiency: avgEfficiency,
      consistencyScore: consistencyScore
    });
  };

  const startSleepSession = () => {
    const session: SleepSession = {
      id: Date.now().toString(),
      startTime: new Date(),
      endTime: new Date(),
      duration: 0,
      quality: 0,
      deepSleep: 0,
      lightSleep: 0,
      remSleep: 0,
      awakenings: 0,
      heartRateAvg: 0,
      heartRateVariability: 0,
      spaceFactors: {
        lightExposure: Math.random() * 50,
        noiseLevel: Math.random() * 30,
        temperature: 20 + Math.random() * 5,
        humidity: 40 + Math.random() * 20,
        radiationLevel: 0.5 + Math.random() * 0.2,
        fluidShift: Math.random() * 10
      },
      sleepStages: {
        stage1: 0,
        stage2: 0,
        stage3: 0,
        rem: 0,
        awake: 0
      }
    };

    setCurrentSession(session);
    setIsSleeping(true);
  };

  const endSleepSession = () => {
    if (!currentSession) return;

    const endTime = new Date();
    const duration = (endTime.getTime() - currentSession.startTime.getTime()) / (1000 * 60); // minutes
    
    // Simulate sleep analysis
    const completedSession: SleepSession = {
      ...currentSession,
      endTime,
      duration,
      quality: Math.max(60, 100 - (currentSession.spaceFactors.lightExposure + currentSession.spaceFactors.noiseLevel) / 2),
      deepSleep: duration * 0.2,
      lightSleep: duration * 0.5,
      remSleep: duration * 0.25,
      awakenings: Math.floor(Math.random() * 5),
      heartRateAvg: 55 + Math.random() * 10,
      heartRateVariability: 40 + Math.random() * 20,
      sleepStages: {
        stage1: duration * 0.05,
        stage2: duration * 0.5,
        stage3: duration * 0.2,
        rem: duration * 0.25,
        awake: duration * 0.05
      }
    };

    setSleepHistory(prev => [completedSession, ...prev]);
    setCurrentSession(null);
    setIsSleeping(false);
  };

  const getSleepQualityColor = (quality: number) => {
    if (quality >= 80) return 'text-green-500';
    if (quality >= 60) return 'text-yellow-500';
    return 'text-red-500';
  };

  const getSleepStageColor = (stage: string) => {
    switch (stage) {
      case 'stage1': return 'bg-blue-200';
      case 'stage2': return 'bg-blue-400';
      case 'stage3': return 'bg-blue-600';
      case 'rem': return 'bg-purple-500';
      case 'awake': return 'bg-gray-400';
      default: return 'bg-gray-200';
    }
  };

  const formatDuration = (minutes: number) => {
    const hours = Math.floor(minutes / 60);
    const mins = Math.round(minutes % 60);
    return `${hours}h ${mins}m`;
  };

  const getSpaceFactorImpact = (factor: string, value: number) => {
    switch (factor) {
      case 'lightExposure':
        return value > 30 ? 'High light exposure may disrupt sleep' : 'Light levels optimal';
      case 'noiseLevel':
        return value > 40 ? 'Noise levels may affect sleep quality' : 'Noise levels acceptable';
      case 'temperature':
        return value > 24 || value < 18 ? 'Temperature may affect sleep comfort' : 'Temperature optimal';
      case 'humidity':
        return value > 60 || value < 30 ? 'Humidity levels may affect comfort' : 'Humidity optimal';
      case 'radiationLevel':
        return value > 1 ? 'Elevated radiation may affect sleep' : 'Radiation levels normal';
      case 'fluidShift':
        return value > 8 ? 'Fluid shift may cause discomfort' : 'Fluid shift minimal';
      default:
        return 'Factor within normal range';
    }
  };

  return (
    <div className="space-y-6">
      {/* Current Sleep Session */}
      {currentSession && (
        <Card className="border-blue-200 bg-blue-50 dark:bg-blue-900/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Moon className="w-5 h-5 text-blue-500" />
              Sleep Session in Progress
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">
                  {formatDuration((Date.now() - currentSession.startTime.getTime()) / (1000 * 60))}
                </div>
                <div className="text-sm text-muted-foreground">Elapsed Time</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">
                  {currentSession.spaceFactors.temperature.toFixed(1)}°C
                </div>
                <div className="text-sm text-muted-foreground">Temperature</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-purple-600">
                  {currentSession.spaceFactors.humidity.toFixed(0)}%
                </div>
                <div className="text-sm text-muted-foreground">Humidity</div>
              </div>
            </div>
            
            <div className="flex justify-center gap-3">
              <Button
                onClick={endSleepSession}
                variant="destructive"
                size="lg"
              >
                <Sun className="w-4 h-4 mr-2" />
                End Sleep Session
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Sleep Control */}
      {!currentSession && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Moon className="w-5 h-5 text-indigo-500" />
              Sleep Tracking
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center">
              <Button
                onClick={startSleepSession}
                size="lg"
                className="bg-indigo-600 hover:bg-indigo-700"
              >
                <Moon className="w-5 h-5 mr-2" />
                Start Sleep Session
              </Button>
              <p className="text-sm text-muted-foreground mt-2">
                Begin monitoring your sleep quality and space environment factors
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Sleep Metrics Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Average Duration */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-sm">
              <Clock className="w-4 h-4 text-blue-500" />
              Avg Duration
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold mb-2">
              {formatDuration(sleepMetrics.averageDuration)}
            </div>
            <Progress value={(sleepMetrics.averageDuration / (sleepGoals.targetDuration * 60)) * 100} className="h-2" />
            <div className="text-xs text-muted-foreground mt-1">
              Target: {sleepGoals.targetDuration}h
            </div>
          </CardContent>
        </Card>

        {/* Average Quality */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-sm">
              <Activity className="w-4 h-4 text-green-500" />
              Avg Quality
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold mb-2">
              <span className={getSleepQualityColor(sleepMetrics.averageQuality)}>
                {Math.round(sleepMetrics.averageQuality)}%
              </span>
            </div>
            <Progress value={sleepMetrics.averageQuality} className="h-2" />
            <div className="text-xs text-muted-foreground mt-1">
              Target: {sleepGoals.targetQuality}%
            </div>
          </CardContent>
        </Card>

        {/* Sleep Efficiency */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-sm">
              <TrendingUp className="w-4 h-4 text-purple-500" />
              Efficiency
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold mb-2">
              {Math.round(sleepMetrics.sleepEfficiency)}%
            </div>
            <Progress value={sleepMetrics.sleepEfficiency} className="h-2" />
            <div className="text-xs text-muted-foreground mt-1">
              Time asleep / Time in bed
            </div>
          </CardContent>
        </Card>

        {/* Consistency */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-sm">
              <BarChart3 className="w-4 h-4 text-orange-500" />
              Consistency
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold mb-2">
              {Math.round(sleepMetrics.consistencyScore)}%
            </div>
            <Progress value={sleepMetrics.consistencyScore} className="h-2" />
            <div className="text-xs text-muted-foreground mt-1">
              Sleep schedule regularity
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Sleep Sessions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-blue-500" />
            Recent Sleep Sessions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {sleepHistory.slice(0, 3).map((session) => (
              <div key={session.id} className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full ${getSleepQualityColor(session.quality)}`} />
                    <div>
                      <div className="font-medium">
                        {session.startTime.toLocaleDateString()}
                      </div>
                      <div className="text-sm text-muted-foreground">
                        {session.startTime.toLocaleTimeString()} - {session.endTime.toLocaleTimeString()}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold">
                      <span className={getSleepQualityColor(session.quality)}>
                        {session.quality}%
                      </span>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {formatDuration(session.duration)}
                    </div>
                  </div>
                </div>

                {/* Sleep Stages Visualization */}
                <div className="mb-3">
                  <div className="text-sm font-medium mb-2">Sleep Stages</div>
                  <div className="flex h-4 rounded overflow-hidden">
                    <div 
                      className={getSleepStageColor('stage1')} 
                      style={{ width: `${(session.sleepStages.stage1 / session.duration) * 100}%` }}
                    />
                    <div 
                      className={getSleepStageColor('stage2')} 
                      style={{ width: `${(session.sleepStages.stage2 / session.duration) * 100}%` }}
                    />
                    <div 
                      className={getSleepStageColor('stage3')} 
                      style={{ width: `${(session.sleepStages.stage3 / session.duration) * 100}%` }}
                    />
                    <div 
                      className={getSleepStageColor('rem')} 
                      style={{ width: `${(session.sleepStages.rem / session.duration) * 100}%` }}
                    />
                    <div 
                      className={getSleepStageColor('awake')} 
                      style={{ width: `${(session.sleepStages.awake / session.duration) * 100}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-xs text-muted-foreground mt-1">
                    <span>Light</span>
                    <span>Deep</span>
                    <span>REM</span>
                    <span>Awake</span>
                  </div>
                </div>

                {/* Space Environment Factors */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2 text-xs">
                  <div className="flex items-center gap-1">
                    <Sun className="w-3 h-3" />
                    <span>Light: {session.spaceFactors.lightExposure.toFixed(0)}%</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Zap className="w-3 h-3" />
                    <span>Noise: {session.spaceFactors.noiseLevel.toFixed(0)}%</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Activity className="w-3 h-3" />
                    <span>Awakenings: {session.awakenings}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Space Sleep Environment Analysis */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="w-5 h-5 text-purple-500" />
            Space Environment Impact
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-3">
              <h4 className="font-medium text-sm">Environmental Factors</h4>
              {sleepHistory.length > 0 && (
                <div className="space-y-2">
                  {Object.entries(sleepHistory[0].spaceFactors).map(([factor, value]) => (
                    <div key={factor} className="flex items-center justify-between">
                      <span className="text-sm capitalize">
                        {factor.replace(/([A-Z])/g, ' $1').trim()}:
                      </span>
                      <div className="flex items-center gap-2">
                        <Progress value={value} className="w-20 h-2" />
                        <span className="text-sm text-muted-foreground">
                          {factor === 'temperature' ? `${value.toFixed(1)}°C` :
                           factor === 'humidity' ? `${value.toFixed(0)}%` :
                           factor === 'radiationLevel' ? `${value.toFixed(2)}mSv` :
                           `${value.toFixed(0)}%`}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div className="space-y-3">
              <h4 className="font-medium text-sm">Sleep Optimization Tips</h4>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>• Maintain consistent sleep schedule despite 16 sunrises/sunsets per day</li>
                <li>• Use blackout curtains to simulate night</li>
                <li>• Keep temperature between 18-24°C</li>
                <li>• Minimize noise and light exposure</li>
                <li>• Practice relaxation techniques before bed</li>
                <li>• Monitor fluid intake to prevent frequent awakenings</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
