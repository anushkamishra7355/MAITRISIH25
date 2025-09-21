import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  Heart, 
  Brain, 
  Activity, 
  Shield, 
  Zap, 
  TrendingUp, 
  AlertTriangle,
  CheckCircle,
  Stethoscope,
  Dumbbell,
  Moon,
  Apple,
  BarChart3,
  Calendar,
  Clock
} from 'lucide-react';
import { PhysicalHealthDashboard } from './PhysicalHealthDashboard';
import { SpaceFitnessTracker } from './SpaceFitnessTracker';
import { NutritionHydrationTracker } from './NutritionHydrationTracker';
import { SleepQualityAnalyzer } from './SleepQualityAnalyzer';
import { PredictiveHealthAnalytics } from './PredictiveHealthAnalytics';
import { EmotionRecognition } from './EmotionRecognition';
import { PsychologicalCompanion } from './PsychologicalCompanion';
import { DebugTest } from './DebugTest';

export function ComprehensiveHealthDashboard() {
  const [activeTab, setActiveTab] = useState('overview');
  const [isMonitoring, setIsMonitoring] = useState(false);
  const [healthScore, setHealthScore] = useState(85);
  const [missionReadiness, setMissionReadiness] = useState(92);

  useEffect(() => {
    // Simulate real-time health monitoring
    const interval = setInterval(() => {
      // Update health score based on various factors
      const newScore = Math.max(60, Math.min(100, healthScore + (Math.random() - 0.5) * 2));
      setHealthScore(Math.round(newScore));
      
      // Update mission readiness
      const newReadiness = Math.max(70, Math.min(100, missionReadiness + (Math.random() - 0.5) * 1));
      setMissionReadiness(Math.round(newReadiness));
    }, 5000);

    return () => clearInterval(interval);
  }, [healthScore, missionReadiness]);

  const getHealthScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-500';
    if (score >= 80) return 'text-blue-500';
    if (score >= 70) return 'text-yellow-500';
    return 'text-red-500';
  };

  const getHealthScoreBadge = (score: number) => {
    if (score >= 90) return 'Excellent';
    if (score >= 80) return 'Good';
    if (score >= 70) return 'Fair';
    return 'Needs Attention';
  };

  return (
    <div className="space-y-6">
      {/* Health Overview Header */}
      <Card className="border-blue-200 bg-gradient-to-r from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle className="flex items-center gap-2 text-xl">
                <Stethoscope className="w-6 h-6 text-blue-600" />
                Comprehensive Health Monitoring
                <Badge variant="outline" className="ml-2">
                  Space Mission Ready
                </Badge>
              </CardTitle>
              <p className="text-sm text-muted-foreground mt-1">
                Real-time monitoring of physical and mental health for optimal mission performance
              </p>
            </div>
            <div className="text-right">
              <div className="text-3xl font-bold">
                <span className={getHealthScoreColor(healthScore)}>
                  {healthScore}
                </span>
                <span className="text-sm text-muted-foreground ml-1">/100</span>
              </div>
              <div className="text-sm text-muted-foreground">
                Overall Health Score
              </div>
              <Badge 
                variant="outline" 
                className={`mt-1 ${getHealthScoreColor(healthScore)}`}
              >
                {getHealthScoreBadge(healthScore)}
              </Badge>
            </div>
          </div>
        </CardHeader>
      </Card>

      {/* Mission Readiness Status */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <div className="text-2xl font-bold text-green-600">
                  {missionReadiness}%
                </div>
                <div className="text-sm text-muted-foreground">
                  Mission Readiness
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/20 rounded-full flex items-center justify-center">
                <Heart className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <div className="text-2xl font-bold text-blue-600">
                  95%
                </div>
                <div className="text-sm text-muted-foreground">
                  Physical Health
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/20 rounded-full flex items-center justify-center">
                <Brain className="w-5 h-5 text-purple-600" />
              </div>
              <div>
                <div className="text-2xl font-bold text-purple-600">
                  88%
                </div>
                <div className="text-sm text-muted-foreground">
                  Mental Health
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-orange-100 dark:bg-orange-900/20 rounded-full flex items-center justify-center">
                <Shield className="w-5 h-5 text-orange-600" />
              </div>
              <div>
                <div className="text-2xl font-bold text-orange-600">
                  92%
                </div>
                <div className="text-sm text-muted-foreground">
                  Space Adaptation
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Main Health Dashboard Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-6">
          <TabsTrigger value="overview" className="flex items-center gap-2">
            <BarChart3 className="w-4 h-4" />
            Overview
          </TabsTrigger>
          <TabsTrigger value="physical" className="flex items-center gap-2">
            <Heart className="w-4 h-4" />
            Physical
          </TabsTrigger>
          <TabsTrigger value="fitness" className="flex items-center gap-2">
            <Dumbbell className="w-4 h-4" />
            Fitness
          </TabsTrigger>
          <TabsTrigger value="nutrition" className="flex items-center gap-2">
            <Apple className="w-4 h-4" />
            Nutrition
          </TabsTrigger>
          <TabsTrigger value="sleep" className="flex items-center gap-2">
            <Moon className="w-4 h-4" />
            Sleep
          </TabsTrigger>
          <TabsTrigger value="analytics" className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4" />
            Analytics
          </TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Debug Test */}
          <DebugTest />
          
          {/* Quick Health Status */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Physical Health Overview */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Heart className="w-5 h-5 text-red-500" />
                  Physical Health Status
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">72 BPM</div>
                    <div className="text-sm text-muted-foreground">Heart Rate</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">98%</div>
                    <div className="text-sm text-muted-foreground">Oxygen Sat</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-orange-600">36.5°C</div>
                    <div className="text-sm text-muted-foreground">Temperature</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-600">85%</div>
                    <div className="text-sm text-muted-foreground">Hydration</div>
                  </div>
                </div>
                <div className="pt-4 border-t">
                  <div className="flex items-center justify-between text-sm">
                    <span>Overall Physical Health</span>
                    <span className="font-medium text-green-600">Excellent</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Mental Health Overview */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Brain className="w-5 h-5 text-blue-500" />
                  Mental Health Status
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-green-600">25%</div>
                    <div className="text-sm text-muted-foreground">Stress Level</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">85%</div>
                    <div className="text-sm text-muted-foreground">Mood</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-600">92%</div>
                    <div className="text-sm text-muted-foreground">Focus</div>
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-orange-600">78%</div>
                    <div className="text-sm text-muted-foreground">Energy</div>
                  </div>
                </div>
                <div className="pt-4 border-t">
                  <div className="flex items-center justify-between text-sm">
                    <span>Overall Mental Health</span>
                    <span className="font-medium text-green-600">Good</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Space Environment Factors */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-indigo-500" />
                Space Environment Impact
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                  <Zap className="w-6 h-6 text-yellow-600 mx-auto mb-2" />
                  <div className="text-lg font-bold text-yellow-600">0.5 mSv</div>
                  <div className="text-sm text-muted-foreground">Daily Radiation</div>
                  <Badge variant="outline" className="mt-1 text-xs">Low Risk</Badge>
                </div>
                <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                  <Activity className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                  <div className="text-lg font-bold text-blue-600">5%</div>
                  <div className="text-sm text-muted-foreground">Fluid Shift</div>
                  <Badge variant="outline" className="mt-1 text-xs">Normal</Badge>
                </div>
                <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                  <CheckCircle className="w-6 h-6 text-green-600 mx-auto mb-2" />
                  <div className="text-lg font-bold text-green-600">95%</div>
                  <div className="text-sm text-muted-foreground">Adaptation</div>
                  <Badge variant="outline" className="mt-1 text-xs">Excellent</Badge>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Recent Activity */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-green-500" />
                  Today's Activity
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 p-2 bg-gray-50 dark:bg-gray-800 rounded">
                    <Dumbbell className="w-4 h-4 text-blue-500" />
                    <div className="flex-1">
                      <div className="text-sm font-medium">Morning Exercise</div>
                      <div className="text-xs text-muted-foreground">30 min • Resistance Training</div>
                    </div>
                    <Badge variant="outline" className="text-xs">Completed</Badge>
                  </div>
                  <div className="flex items-center gap-3 p-2 bg-gray-50 dark:bg-gray-800 rounded">
                    <Apple className="w-4 h-4 text-green-500" />
                    <div className="flex-1">
                      <div className="text-sm font-medium">Nutrition Check</div>
                      <div className="text-xs text-muted-foreground">2,100 cal • 95g protein</div>
                    </div>
                    <Badge variant="outline" className="text-xs">On Track</Badge>
                  </div>
                  <div className="flex items-center gap-3 p-2 bg-gray-50 dark:bg-gray-800 rounded">
                    <Brain className="w-4 h-4 text-purple-500" />
                    <div className="flex-1">
                      <div className="text-sm font-medium">Mental Health Check</div>
                      <div className="text-xs text-muted-foreground">15 min • Meditation</div>
                    </div>
                    <Badge variant="outline" className="text-xs">Completed</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-orange-500" />
                  Health Alerts
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex items-center gap-3 p-2 bg-green-50 dark:bg-green-900/20 rounded">
                    <CheckCircle className="w-4 h-4 text-green-500" />
                    <div className="text-sm">All systems operating normally</div>
                  </div>
                  <div className="flex items-center gap-3 p-2 bg-blue-50 dark:bg-blue-900/20 rounded">
                    <Clock className="w-4 h-4 text-blue-500" />
                    <div className="text-sm">Sleep schedule optimization recommended</div>
                  </div>
                  <div className="flex items-center gap-3 p-2 bg-yellow-50 dark:bg-yellow-900/20 rounded">
                    <TrendingUp className="w-4 h-4 text-yellow-500" />
                    <div className="text-sm">Exercise intensity can be increased</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="physical">
          <PhysicalHealthDashboard isActive={true} />
        </TabsContent>

        <TabsContent value="fitness">
          <SpaceFitnessTracker />
        </TabsContent>

        <TabsContent value="nutrition">
          <NutritionHydrationTracker />
        </TabsContent>

        <TabsContent value="sleep">
          <SleepQualityAnalyzer />
        </TabsContent>

        <TabsContent value="analytics">
          <PredictiveHealthAnalytics />
        </TabsContent>
      </Tabs>

      {/* Mental Health Components */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <EmotionRecognition
          onEmotionDetected={() => {}}
          isActive={isMonitoring}
          onToggle={() => setIsMonitoring(!isMonitoring)}
        />
        <PsychologicalCompanion
          currentEmotion={{
            facial: { happiness: 70, sadness: 10, anger: 5, fear: 8, surprise: 7, neutral: 60 },
            voice: { stress: 25, energy: 80, confidence: 85 },
            overall: 'positive'
          }}
          isActive={isMonitoring}
        />
      </div>
    </div>
  );
}
