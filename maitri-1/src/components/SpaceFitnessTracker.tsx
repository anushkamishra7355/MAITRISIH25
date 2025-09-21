import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { 
  Dumbbell, 
  Play, 
  Pause, 
  RotateCcw, 
  Timer, 
  Target, 
  TrendingUp, 
  Award,
  Zap,
  Heart,
  Activity,
  Calendar,
  CheckCircle,
  Clock,
  Flame
} from 'lucide-react';

interface ExerciseSession {
  id: string;
  type: 'cardio' | 'strength' | 'flexibility' | 'balance' | 'space_adaptation';
  name: string;
  duration: number; // minutes
  intensity: 'low' | 'medium' | 'high';
  caloriesBurned: number;
  heartRateAvg: number;
  heartRateMax: number;
  completed: boolean;
  timestamp: Date;
  spaceSpecific: boolean;
}

interface FitnessGoal {
  id: string;
  type: 'daily_exercise' | 'weekly_strength' | 'cardio_endurance' | 'muscle_mass' | 'bone_density';
  target: number;
  current: number;
  unit: string;
  deadline: Date;
  achieved: boolean;
}

export function SpaceFitnessTracker() {
  const [currentSession, setCurrentSession] = useState<ExerciseSession | null>(null);
  const [isExercising, setIsExercising] = useState(false);
  const [sessionTime, setSessionTime] = useState(0);
  const [exerciseHistory, setExerciseHistory] = useState<ExerciseSession[]>([]);
  const [fitnessGoals, setFitnessGoals] = useState<FitnessGoal[]>([]);
  const [selectedExercise, setSelectedExercise] = useState<string>('');

  // Space-specific exercises for astronauts
  const spaceExercises = {
    cardio: [
      { id: 'treadmill', name: 'Treadmill Running', duration: 30, intensity: 'medium', spaceSpecific: true },
      { id: 'cycling', name: 'Stationary Cycling', duration: 25, intensity: 'medium', spaceSpecific: true },
      { id: 'rowing', name: 'Rowing Machine', duration: 20, intensity: 'high', spaceSpecific: true },
      { id: 'jumping', name: 'Jump Rope Simulation', duration: 15, intensity: 'high', spaceSpecific: false }
    ],
    strength: [
      { id: 'squats', name: 'Zero-G Squats', duration: 20, intensity: 'medium', spaceSpecific: true },
      { id: 'pushups', name: 'Wall Push-ups', duration: 15, intensity: 'medium', spaceSpecific: true },
      { id: 'resistance', name: 'Resistance Band Training', duration: 25, intensity: 'medium', spaceSpecific: true },
      { id: 'core', name: 'Core Stability Exercises', duration: 20, intensity: 'high', spaceSpecific: true }
    ],
    flexibility: [
      { id: 'yoga', name: 'Space Yoga', duration: 30, intensity: 'low', spaceSpecific: true },
      { id: 'stretching', name: 'Pre/Post Exercise Stretching', duration: 15, intensity: 'low', spaceSpecific: false },
      { id: 'mobility', name: 'Joint Mobility Exercises', duration: 20, intensity: 'low', spaceSpecific: true }
    ],
    balance: [
      { id: 'balance_board', name: 'Balance Board Training', duration: 15, intensity: 'medium', spaceSpecific: true },
      { id: 'vestibular', name: 'Vestibular Adaptation', duration: 20, intensity: 'medium', spaceSpecific: true },
      { id: 'coordination', name: 'Coordination Drills', duration: 15, intensity: 'medium', spaceSpecific: true }
    ],
    space_adaptation: [
      { id: 'fluid_shift', name: 'Fluid Shift Management', duration: 25, intensity: 'low', spaceSpecific: true },
      { id: 'bone_loss', name: 'Bone Density Maintenance', duration: 30, intensity: 'high', spaceSpecific: true },
      { id: 'muscle_atrophy', name: 'Muscle Atrophy Prevention', duration: 35, intensity: 'high', spaceSpecific: true },
      { id: 'cardiovascular', name: 'Cardiovascular Adaptation', duration: 40, intensity: 'medium', spaceSpecific: true }
    ]
  };

  useEffect(() => {
    initializeFitnessGoals();
    loadExerciseHistory();
  }, []);

  useEffect(() => {
    let interval: number;
    if (isExercising && currentSession) {
      interval = setInterval(() => {
        setSessionTime(prev => prev + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isExercising, currentSession]);

  const initializeFitnessGoals = () => {
    const goals: FitnessGoal[] = [
      {
        id: 'daily_exercise',
        type: 'daily_exercise',
        target: 60, // minutes
        current: 0,
        unit: 'minutes',
        deadline: new Date(Date.now() + 24 * 60 * 60 * 1000),
        achieved: false
      },
      {
        id: 'weekly_strength',
        type: 'weekly_strength',
        target: 150, // minutes
        current: 0,
        unit: 'minutes',
        deadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        achieved: false
      },
      {
        id: 'cardio_endurance',
        type: 'cardio_endurance',
        target: 300, // minutes
        current: 0,
        unit: 'minutes',
        deadline: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
        achieved: false
      },
      {
        id: 'muscle_mass',
        type: 'muscle_mass',
        target: 45, // percentage
        current: 42,
        unit: '%',
        deadline: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000),
        achieved: false
      }
    ];
    setFitnessGoals(goals);
  };

  const loadExerciseHistory = () => {
    // Simulate loading exercise history
    const history: ExerciseSession[] = [
      {
        id: '1',
        type: 'cardio',
        name: 'Treadmill Running',
        duration: 30,
        intensity: 'medium',
        caloriesBurned: 250,
        heartRateAvg: 140,
        heartRateMax: 165,
        completed: true,
        timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
        spaceSpecific: true
      },
      {
        id: '2',
        type: 'strength',
        name: 'Zero-G Squats',
        duration: 20,
        intensity: 'medium',
        caloriesBurned: 180,
        heartRateAvg: 120,
        heartRateMax: 145,
        completed: true,
        timestamp: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000),
        spaceSpecific: true
      }
    ];
    setExerciseHistory(history);
  };

  const startExercise = (exerciseType: string, exerciseId: string) => {
    const exercise = Object.values(spaceExercises)
      .flat()
      .find(ex => ex.id === exerciseId);

    if (!exercise) return;

    const session: ExerciseSession = {
      id: Date.now().toString(),
      type: exerciseType as any,
      name: exercise.name,
      duration: exercise.duration,
      intensity: exercise.intensity as any,
      caloriesBurned: 0,
      heartRateAvg: 0,
      heartRateMax: 0,
      completed: false,
      timestamp: new Date(),
      spaceSpecific: exercise.spaceSpecific
    };

    setCurrentSession(session);
    setIsExercising(true);
    setSessionTime(0);
    setSelectedExercise(exerciseId);
  };

  const stopExercise = () => {
    if (!currentSession) return;

    const completedSession: ExerciseSession = {
      ...currentSession,
      completed: true,
      caloriesBurned: calculateCaloriesBurned(currentSession, sessionTime),
      heartRateAvg: calculateHeartRate(currentSession.intensity, 'avg'),
      heartRateMax: calculateHeartRate(currentSession.intensity, 'max')
    };

    setExerciseHistory(prev => [completedSession, ...prev]);
    updateFitnessGoals(completedSession);
    
    setCurrentSession(null);
    setIsExercising(false);
    setSessionTime(0);
    setSelectedExercise('');
  };

  const calculateCaloriesBurned = (session: ExerciseSession, timeInSeconds: number): number => {
    const timeInMinutes = timeInSeconds / 60;
    const baseCalories = {
      low: 5,
      medium: 8,
      high: 12
    };
    return Math.round(baseCalories[session.intensity] * timeInMinutes);
  };

  const calculateHeartRate = (intensity: string, type: 'avg' | 'max'): number => {
    const baseRates = {
      low: { avg: 100, max: 120 },
      medium: { avg: 130, max: 150 },
      high: { avg: 150, max: 180 }
    };
    return baseRates[intensity as keyof typeof baseRates][type];
  };

  const updateFitnessGoals = (session: ExerciseSession) => {
    setFitnessGoals(prev => prev.map(goal => {
      if (goal.type === 'daily_exercise') {
        const newCurrent = goal.current + session.duration;
        return {
          ...goal,
          current: newCurrent,
          achieved: newCurrent >= goal.target
        };
      }
      if (goal.type === 'weekly_strength' && session.type === 'strength') {
        const newCurrent = goal.current + session.duration;
        return {
          ...goal,
          current: newCurrent,
          achieved: newCurrent >= goal.target
        };
      }
      if (goal.type === 'cardio_endurance' && session.type === 'cardio') {
        const newCurrent = goal.current + session.duration;
        return {
          ...goal,
          current: newCurrent,
          achieved: newCurrent >= goal.target
        };
      }
      return goal;
    }));
  };

  const formatTime = (seconds: number): string => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getIntensityColor = (intensity: string) => {
    switch (intensity) {
      case 'low': return 'text-green-500';
      case 'medium': return 'text-yellow-500';
      case 'high': return 'text-red-500';
      default: return 'text-gray-500';
    }
  };

  const getExerciseTypeIcon = (type: string) => {
    switch (type) {
      case 'cardio': return <Heart className="w-4 h-4 text-red-500" />;
      case 'strength': return <Dumbbell className="w-4 h-4 text-blue-500" />;
      case 'flexibility': return <Activity className="w-4 h-4 text-green-500" />;
      case 'balance': return <Target className="w-4 h-4 text-purple-500" />;
      case 'space_adaptation': return <Zap className="w-4 h-4 text-orange-500" />;
      default: return <Activity className="w-4 h-4 text-gray-500" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Current Exercise Session */}
      {currentSession && (
        <Card className="border-blue-200 bg-blue-50 dark:bg-blue-900/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              {getExerciseTypeIcon(currentSession.type)}
              Current Exercise: {currentSession.name}
              {currentSession.spaceSpecific && (
                <Badge variant="outline" className="text-xs">
                  Space-Specific
                </Badge>
              )}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600">
                  {formatTime(sessionTime)}
                </div>
                <div className="text-sm text-muted-foreground">Elapsed Time</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600">
                  {calculateCaloriesBurned(currentSession, sessionTime)}
                </div>
                <div className="text-sm text-muted-foreground">Calories Burned</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-red-600">
                  {calculateHeartRate(currentSession.intensity, 'avg')}
                </div>
                <div className="text-sm text-muted-foreground">Avg Heart Rate</div>
              </div>
            </div>
            
            <div className="flex justify-center gap-3">
              <Button
                onClick={stopExercise}
                variant="destructive"
                size="lg"
              >
                <Pause className="w-4 h-4 mr-2" />
                Stop Exercise
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Exercise Categories */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {Object.entries(spaceExercises).map(([category, exercises]) => (
          <Card key={category}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                {getExerciseTypeIcon(category)}
                {category.charAt(0).toUpperCase() + category.slice(1).replace('_', ' ')}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {exercises.map((exercise) => (
                <div
                  key={exercise.id}
                  className={`p-3 rounded-lg border cursor-pointer transition-all hover:scale-105 ${
                    selectedExercise === exercise.id
                      ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => startExercise(category, exercise.id)}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium text-sm">{exercise.name}</div>
                      <div className="text-xs text-muted-foreground">
                        {exercise.duration} min • {exercise.intensity} intensity
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {exercise.spaceSpecific && (
                        <Badge variant="outline" className="text-xs">
                          Space
                        </Badge>
                      )}
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={(e) => {
                          e.stopPropagation();
                          startExercise(category, exercise.id);
                        }}
                        disabled={isExercising}
                      >
                        <Play className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Fitness Goals */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="w-5 h-5 text-purple-500" />
            Fitness Goals
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {fitnessGoals.map((goal) => (
              <div key={goal.id} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-sm">
                    {goal.type.replace('_', ' ').charAt(0).toUpperCase() + 
                     goal.type.replace('_', ' ').slice(1)}
                  </span>
                  {goal.achieved && (
                    <CheckCircle className="w-4 h-4 text-green-500" />
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <Progress 
                    value={(goal.current / goal.target) * 100} 
                    className="flex-1 h-2" 
                  />
                  <span className="text-sm text-muted-foreground">
                    {goal.current}/{goal.target} {goal.unit}
                  </span>
                </div>
                <div className="text-xs text-muted-foreground">
                  Deadline: {goal.deadline.toLocaleDateString()}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Exercise History */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="w-5 h-5 text-blue-500" />
            Recent Exercise Sessions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {exerciseHistory.slice(0, 5).map((session) => (
              <div key={session.id} className="flex items-center gap-4 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div className="flex items-center gap-2">
                  {getExerciseTypeIcon(session.type)}
                  {session.spaceSpecific && (
                    <Badge variant="outline" className="text-xs">
                      Space
                    </Badge>
                  )}
                </div>
                <div className="flex-1">
                  <div className="font-medium text-sm">{session.name}</div>
                  <div className="text-xs text-muted-foreground">
                    {session.timestamp.toLocaleDateString()} • {session.duration} min
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-sm font-medium">
                    <span className={getIntensityColor(session.intensity)}>
                      {session.intensity}
                    </span>
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {session.caloriesBurned} cal
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Space-Specific Health Benefits */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Award className="w-5 h-5 text-green-500" />
            Space Exercise Benefits
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <h4 className="font-medium text-sm">Physical Benefits</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Prevents muscle atrophy in zero gravity</li>
                <li>• Maintains bone density</li>
                <li>• Improves cardiovascular health</li>
                <li>• Enhances balance and coordination</li>
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="font-medium text-sm">Mental Benefits</h4>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Reduces stress and anxiety</li>
                <li>• Improves sleep quality</li>
                <li>• Boosts mood and energy</li>
                <li>• Enhances cognitive function</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
