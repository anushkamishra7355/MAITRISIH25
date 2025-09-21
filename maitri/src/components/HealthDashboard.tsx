import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { Alert, AlertDescription } from './ui/alert';
import { Button } from './ui/button';
import { 
  Heart, 
  Brain, 
  Moon, 
  Users, 
  TrendingUp, 
  AlertTriangle, 
  Calendar,
  Activity,
  Target,
  Download,
  Zap,
  Shield,
  Star
} from 'lucide-react';
import { HealthMetrics, CriticalAlert } from '../types';
import { useAuth } from '../hooks/useAuth';
import { useState, useEffect } from 'react';
import { MentalHealthAssessment, SessionEmotionAnalysis } from '../types/session';

export function HealthDashboard() {
  const { user } = useAuth();
  const [assessmentData, setAssessmentData] = useState<MentalHealthAssessment | null>(null);
  const [sessionHistory, setSessionHistory] = useState<SessionEmotionAnalysis[]>([]);
  const [improvements, setImprovements] = useState<{
    stressReduction: number;
    moodImprovement: number;
    sleepEnhancement: number;
    focusGains: number;
  }>({
    stressReduction: 0,
    moodImprovement: 0,
    sleepEnhancement: 0,
    focusGains: 0
  });

  // Load assessment data and session history
  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        // Try to load from offline storage
        const storageModule = await import('../utils/offlineStorage');
        if (storageModule?.offlineStorage) {
          const sessions = await storageModule.offlineStorage.getAllSessions();
          if (sessions && sessions.length > 0) {
            // Get the latest assessment
            const latestSession = sessions[sessions.length - 1];
            if (latestSession.initialAssessment) {
              setAssessmentData(latestSession.initialAssessment);
            }
            
            // Calculate improvements over time
            if (sessions.length > 1) {
              const firstSession = sessions[0];
              const latest = latestSession;
              
              if (firstSession.initialAssessment && latest.initialAssessment) {
                setImprovements({
                  stressReduction: Math.max(0, firstSession.initialAssessment.stress - latest.initialAssessment.stress),
                  moodImprovement: Math.max(0, latest.initialAssessment.mood - firstSession.initialAssessment.mood),
                  sleepEnhancement: Math.max(0, latest.initialAssessment.sleepQuality - firstSession.initialAssessment.sleepQuality),
                  focusGains: Math.max(0, latest.initialAssessment.focus - firstSession.initialAssessment.focus)
                });
              }
            }
            
            // Extract emotion analysis from sessions
            const emotionAnalyses = sessions
              .map(s => s.emotionAnalysis)
              .filter(Boolean);
            setSessionHistory(emotionAnalyses);
          }
        }
      } catch (error) {
        console.warn('Could not load session data:', error);
      }
    };

    loadDashboardData();
  }, []);

  // Calculate dynamic health metrics based on assessment data
  const healthMetrics: HealthMetrics = assessmentData ? {
    mentalWellbeing: Math.round((assessmentData.mood + assessmentData.energy + assessmentData.focus) / 3),
    stressLevel: assessmentData.stress,
    sleepQuality: assessmentData.sleepQuality,
    socialConnection: assessmentData.socialConnection,
    moodStability: Math.round((assessmentData.mood + (100 - assessmentData.anxiety)) / 2),
    lastUpdated: new Date()
  } : {
    mentalWellbeing: 78,
    stressLevel: 35,
    sleepQuality: 82,
    socialConnection: 65,
    moodStability: 73,
    lastUpdated: new Date()
  };

  const criticalAlerts: CriticalAlert[] = [
    {
      id: '1',
      type: 'stress',
      severity: 'medium',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
      description: 'Elevated stress levels detected during EVA preparation',
      resolved: false
    },
    {
      id: '2',
      type: 'isolation',
      severity: 'low',
      timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000),
      description: 'Reduced social interaction patterns observed',
      resolved: true
    }
  ];

  const weeklyTrends = [
    { day: 'Mon', mood: 75, stress: 40, sleep: 85 },
    { day: 'Tue', mood: 72, stress: 45, sleep: 78 },
    { day: 'Wed', mood: 78, stress: 35, sleep: 82 },
    { day: 'Thu', mood: 74, stress: 38, sleep: 80 },
    { day: 'Fri', mood: 76, stress: 32, sleep: 85 },
    { day: 'Sat', mood: 80, stress: 28, sleep: 88 },
    { day: 'Sun', mood: 78, stress: 35, sleep: 82 }
  ];

  const getHealthColor = (value: number, invert: boolean = false) => {
    if (invert) {
      if (value >= 70) return 'text-red-500';
      if (value >= 40) return 'text-yellow-500';
      return 'text-green-500';
    }
    if (value >= 80) return 'text-green-500';
    if (value >= 60) return 'text-yellow-500';
    return 'text-red-500';
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'low': return 'bg-blue-500';
      case 'medium': return 'bg-yellow-500';
      case 'high': return 'bg-orange-500';
      case 'critical': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="flex-1 p-6 space-y-6 overflow-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Health Dashboard</h1>
          <p className="text-muted-foreground">
            Mental health monitoring for {user?.name} • Mission: {user?.mission}
          </p>
        </div>
        <Button variant="outline" className="flex items-center gap-2">
          <Download className="w-4 h-4" />
          Export Report
        </Button>
      </div>

      {/* Critical Alerts */}
      {criticalAlerts.filter(alert => !alert.resolved).length > 0 && (
        <Alert className="border-orange-500/50 bg-orange-500/10">
          <AlertTriangle className="w-4 h-4" />
          <AlertDescription>
            {criticalAlerts.filter(alert => !alert.resolved).length} active alert(s) requiring attention
          </AlertDescription>
        </Alert>
      )}

      {/* Main Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Mental Wellbeing */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              <Brain className="w-5 h-5 text-blue-500" />
              Mental Wellbeing
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between mb-2">
              <span className="text-2xl font-bold">{healthMetrics.mentalWellbeing}%</span>
              <Badge className={`${getHealthColor(healthMetrics.mentalWellbeing)} bg-transparent border-current`}>
                Good
              </Badge>
            </div>
            <Progress value={healthMetrics.mentalWellbeing} className="h-3" />
            <p className="text-sm text-muted-foreground mt-2">
              Stable cognitive function and emotional regulation
            </p>
          </CardContent>
        </Card>

        {/* Stress Level */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              <Activity className="w-5 h-5 text-orange-500" />
              Stress Level
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between mb-2">
              <span className="text-2xl font-bold">{healthMetrics.stressLevel}%</span>
              <Badge className={`${getHealthColor(healthMetrics.stressLevel, true)} bg-transparent border-current`}>
                Moderate
              </Badge>
            </div>
            <Progress 
              value={healthMetrics.stressLevel} 
              className="h-3 [&>div]:bg-orange-500" 
            />
            <p className="text-sm text-muted-foreground mt-2">
              Elevated during mission-critical tasks
            </p>
          </CardContent>
        </Card>

        {/* Sleep Quality */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              <Moon className="w-5 h-5 text-purple-500" />
              Sleep Quality
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between mb-2">
              <span className="text-2xl font-bold">{healthMetrics.sleepQuality}%</span>
              <Badge className={`${getHealthColor(healthMetrics.sleepQuality)} bg-transparent border-current`}>
                Good
              </Badge>
            </div>
            <Progress 
              value={healthMetrics.sleepQuality} 
              className="h-3 [&>div]:bg-purple-500" 
            />
            <p className="text-sm text-muted-foreground mt-2">
              7.2 hours average, REM cycles stable
            </p>
          </CardContent>
        </Card>

        {/* Social Connection */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              <Users className="w-5 h-5 text-green-500" />
              Social Connection
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between mb-2">
              <span className="text-2xl font-bold">{healthMetrics.socialConnection}%</span>
              <Badge className={`${getHealthColor(healthMetrics.socialConnection)} bg-transparent border-current`}>
                Fair
              </Badge>
            </div>
            <Progress 
              value={healthMetrics.socialConnection} 
              className="h-3 [&>div]:bg-green-500" 
            />
            <p className="text-sm text-muted-foreground mt-2">
              Regular crew interactions, family calls scheduled
            </p>
          </CardContent>
        </Card>

        {/* Mood Stability */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              <Heart className="w-5 h-5 text-pink-500" />
              Mood Stability
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between mb-2">
              <span className="text-2xl font-bold">{healthMetrics.moodStability}%</span>
              <Badge className={`${getHealthColor(healthMetrics.moodStability)} bg-transparent border-current`}>
                Good
              </Badge>
            </div>
            <Progress 
              value={healthMetrics.moodStability} 
              className="h-3 [&>div]:bg-pink-500" 
            />
            <p className="text-sm text-muted-foreground mt-2">
              Consistent emotional patterns, minor fluctuations
            </p>
          </CardContent>
        </Card>

        {/* Mission Performance */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-base">
              <Target className="w-5 h-5 text-blue-600" />
              Mission Performance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between mb-2">
              <span className="text-2xl font-bold">91%</span>
              <Badge className="text-green-500 bg-transparent border-current">
                Excellent
              </Badge>
            </div>
            <Progress value={91} className="h-3 [&>div]:bg-blue-600" />
            <p className="text-sm text-muted-foreground mt-2">
              Task completion rate above baseline
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Improvements Section */}
      {(improvements.stressReduction > 0 || improvements.moodImprovement > 0 || improvements.sleepEnhancement > 0 || improvements.focusGains > 0) && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Star className="w-5 h-5 text-yellow-500" />
              Your Progress & Improvements
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {improvements.stressReduction > 0 && (
                <div className="text-center p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
                  <Zap className="w-8 h-8 text-green-400 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-green-400">-{improvements.stressReduction}%</div>
                  <div className="text-sm text-green-300">Stress Reduction</div>
                </div>
              )}
              {improvements.moodImprovement > 0 && (
                <div className="text-center p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg">
                  <Heart className="w-8 h-8 text-blue-400 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-blue-400">+{improvements.moodImprovement}%</div>
                  <div className="text-sm text-blue-300">Mood Improvement</div>
                </div>
              )}
              {improvements.sleepEnhancement > 0 && (
                <div className="text-center p-4 bg-purple-500/10 border border-purple-500/20 rounded-lg">
                  <Moon className="w-8 h-8 text-purple-400 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-purple-400">+{improvements.sleepEnhancement}%</div>
                  <div className="text-sm text-purple-300">Sleep Quality</div>
                </div>
              )}
              {improvements.focusGains > 0 && (
                <div className="text-center p-4 bg-orange-500/10 border border-orange-500/20 rounded-lg">
                  <Target className="w-8 h-8 text-orange-400 mx-auto mb-2" />
                  <div className="text-2xl font-bold text-orange-400">+{improvements.focusGains}%</div>
                  <div className="text-sm text-orange-300">Focus Gains</div>
                </div>
              )}
            </div>
            <div className="mt-4 p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg">
              <p className="text-blue-300 text-sm">
                <strong>Great progress!</strong> Your consistent use of Maitri's mental health tools is showing positive results. 
                Keep up the excellent work in maintaining your psychological well-being during this mission.
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Weekly Trends */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5" />
            Weekly Trends
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {/* Simple chart representation */}
            <div className="grid grid-cols-7 gap-4">
              {weeklyTrends.map((day) => (
                <div key={day.day} className="text-center">
                  <div className="text-sm font-medium mb-2">{day.day}</div>
                  <div className="space-y-2">
                    <div 
                      className="bg-blue-500 rounded-sm" 
                      style={{ height: `${day.mood}px` }}
                      title={`Mood: ${day.mood}%`}
                    />
                    <div 
                      className="bg-orange-500 rounded-sm" 
                      style={{ height: `${day.stress}px` }}
                      title={`Stress: ${day.stress}%`}
                    />
                    <div 
                      className="bg-purple-500 rounded-sm" 
                      style={{ height: `${day.sleep}px` }}
                      title={`Sleep: ${day.sleep}%`}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="flex items-center gap-6 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-blue-500 rounded-sm" />
                <span>Mood</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-orange-500 rounded-sm" />
                <span>Stress</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-purple-500 rounded-sm" />
                <span>Sleep</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Alerts History */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5" />
            Recent Alerts
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {criticalAlerts.map((alert) => (
              <div key={alert.id} className="flex items-start gap-3 p-3 border rounded-lg">
                <div className={`w-2 h-2 rounded-full mt-2 ${getSeverityColor(alert.severity)}`} />
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium capitalize">{alert.type} Alert</span>
                    <Badge variant="outline" className={`${getSeverityColor(alert.severity)} text-white border-0`}>
                      {alert.severity}
                    </Badge>
                    {alert.resolved && (
                      <Badge variant="outline" className="bg-green-500 text-white border-0">
                        Resolved
                      </Badge>
                    )}
                  </div>
                  <p className="text-sm text-muted-foreground mb-1">{alert.description}</p>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <Calendar className="w-3 h-3" />
                    <span>{alert.timestamp.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}