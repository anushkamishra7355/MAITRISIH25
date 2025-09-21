import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { Alert, AlertDescription } from './ui/alert';
import { 
  Heart, 
  Activity, 
  Thermometer, 
  Droplets, 
  Wind, 
  Shield, 
  Zap, 
  Brain, 
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  Minus,
  Play,
  Pause,
  RefreshCw,
  Stethoscope,
  Pill,
  Dumbbell,
  Moon,
  Sun
} from 'lucide-react';
import { BiometricData, SpaceSpecificMetrics, biometricSensorManager } from '../utils/biometricSensors';

interface PhysicalHealthDashboardProps {
  isActive: boolean;
}

export function PhysicalHealthDashboard({ isActive }: PhysicalHealthDashboardProps) {
  const [currentData, setCurrentData] = useState<BiometricData | null>(null);
  const [spaceMetrics, setSpaceMetrics] = useState<SpaceSpecificMetrics | null>(null);
  const [isMonitoring, setIsMonitoring] = useState(false);
  const [anomalies, setAnomalies] = useState<any[]>([]);
  const [healthTrends, setHealthTrends] = useState<any>(null);
  const [sensorStatus, setSensorStatus] = useState<any>(null);

  useEffect(() => {
    if (isActive) {
      initializeSensors();
    }
  }, [isActive]);

  const initializeSensors = async () => {
    const success = await biometricSensorManager.initializeSensors();
    if (success) {
      setIsMonitoring(true);
      biometricSensorManager.startMonitoring();
      
      // Update data every second
      const updateInterval = setInterval(() => {
        if (!isActive) {
          clearInterval(updateInterval);
          return;
        }
        
        updateHealthData();
      }, 1000);
    }
  };

  const updateHealthData = () => {
    const data = biometricSensorManager.getCurrentData();
    const metrics = biometricSensorManager.getSpaceMetrics();
    const detectedAnomalies = biometricSensorManager.detectAnomalies();
    const trends = biometricSensorManager.analyzeHealthTrends();
    const status = biometricSensorManager.getSensorStatus();

    setCurrentData(data);
    setSpaceMetrics(metrics);
    setAnomalies(detectedAnomalies);
    setHealthTrends(trends);
    setSensorStatus(status);
  };

  const toggleMonitoring = () => {
    if (isMonitoring) {
      biometricSensorManager.stopMonitoring();
      setIsMonitoring(false);
    } else {
      biometricSensorManager.startMonitoring();
      setIsMonitoring(true);
    }
  };

  const getHealthStatusColor = (value: number, thresholds: { low: number; high: number }) => {
    if (value < thresholds.low) return 'text-red-500';
    if (value > thresholds.high) return 'text-orange-500';
    return 'text-green-500';
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'increasing': return <TrendingUp className="w-4 h-4 text-red-500" />;
      case 'decreasing': return <TrendingDown className="w-4 h-4 text-green-500" />;
      default: return <Minus className="w-4 h-4 text-gray-500" />;
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'bg-red-500';
      case 'high': return 'bg-orange-500';
      case 'moderate': return 'bg-yellow-500';
      default: return 'bg-green-500';
    }
  };

  if (!currentData || !spaceMetrics) {
    return (
      <Card className="w-full">
        <CardContent className="p-6 text-center">
          <div className="flex items-center justify-center gap-3">
            <Stethoscope className="w-8 h-8 text-blue-500" />
            <div>
              <h3 className="text-lg font-semibold">Initializing Health Monitoring</h3>
              <p className="text-sm text-muted-foreground">Setting up biometric sensors...</p>
            </div>
          </div>
          <Button 
            onClick={initializeSensors} 
            className="mt-4"
            disabled={!isActive}
          >
            <Play className="w-4 h-4 mr-2" />
            Start Health Monitoring
          </Button>
        </CardContent>
      </Card>
    );
  }

  return (
    <div className="space-y-6">
      {/* Health Monitoring Status */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-green-500" />
            Real-time Health Monitoring
            <Badge variant={isMonitoring ? "default" : "outline"} className="ml-auto">
              {isMonitoring ? 'Active' : 'Inactive'}
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className={`w-3 h-3 rounded-full ${isMonitoring ? 'bg-green-500 animate-pulse' : 'bg-gray-400'}`} />
                <span className="text-sm">
                  {isMonitoring ? 'Monitoring Active' : 'Monitoring Stopped'}
                </span>
              </div>
              <div className="text-sm text-muted-foreground">
                Last Update: {currentData.timestamp.toLocaleTimeString()}
              </div>
            </div>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={updateHealthData}
              >
                <RefreshCw className="w-4 h-4" />
              </Button>
              <Button
                variant={isMonitoring ? "destructive" : "default"}
                size="sm"
                onClick={toggleMonitoring}
              >
                {isMonitoring ? (
                  <>
                    <Pause className="w-4 h-4 mr-2" />
                    Stop
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 mr-2" />
                    Start
                  </>
                )}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Critical Alerts */}
      {anomalies.length > 0 && (
        <div className="space-y-2">
          {anomalies.map((anomaly, index) => (
            <Alert key={index} className={`border-${anomaly.severity === 'critical' ? 'red' : anomaly.severity === 'high' ? 'orange' : 'yellow'}-500`}>
              <AlertTriangle className="w-4 h-4" />
              <AlertDescription>
                <div className="flex items-center gap-2">
                  <Badge className={`${getSeverityColor(anomaly.severity)} text-white border-0`}>
                    {anomaly.severity.toUpperCase()}
                  </Badge>
                  <span className="font-medium">{anomaly.message}</span>
                </div>
                <p className="text-sm mt-1">{anomaly.recommendation}</p>
              </AlertDescription>
            </Alert>
          ))}
        </div>
      )}

      {/* Core Vital Signs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Heart Rate */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-sm">
              <Heart className="w-4 h-4 text-red-500" />
              Heart Rate
              {healthTrends?.heartRate && getTrendIcon(healthTrends.heartRate)}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold mb-2">
              <span className={getHealthStatusColor(currentData.heartRate.current, { low: 60, high: 100 })}>
                {currentData.heartRate.current}
              </span>
              <span className="text-sm text-muted-foreground ml-1">BPM</span>
            </div>
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span>Resting: {currentData.heartRate.resting}</span>
                <span>Max: {currentData.heartRate.max}</span>
              </div>
              <Progress value={(currentData.heartRate.current / currentData.heartRate.max) * 100} className="h-1" />
              <Badge variant="outline" className="text-xs">
                {currentData.heartRate.rhythm}
              </Badge>
            </div>
          </CardContent>
        </Card>

        {/* Blood Pressure */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-sm">
              <Activity className="w-4 h-4 text-blue-500" />
              Blood Pressure
              {healthTrends?.bloodPressure && getTrendIcon(healthTrends.bloodPressure)}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold mb-2">
              <span className={getHealthStatusColor(currentData.bloodPressure.systolic, { low: 90, high: 140 })}>
                {currentData.bloodPressure.systolic}/{currentData.bloodPressure.diastolic}
              </span>
              <span className="text-sm text-muted-foreground ml-1">mmHg</span>
            </div>
            <div className="space-y-1">
              <div className="text-xs text-muted-foreground">
                Mean: {currentData.bloodPressure.mean} mmHg
              </div>
              <Badge 
                variant="outline" 
                className={`text-xs ${
                  currentData.bloodPressure.category === 'crisis' ? 'border-red-500 text-red-500' :
                  currentData.bloodPressure.category === 'high_stage2' ? 'border-orange-500 text-orange-500' :
                  currentData.bloodPressure.category === 'high_stage1' ? 'border-yellow-500 text-yellow-500' :
                  'border-green-500 text-green-500'
                }`}
              >
                {currentData.bloodPressure.category.replace('_', ' ')}
              </Badge>
            </div>
          </CardContent>
        </Card>

        {/* Oxygen Saturation */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-sm">
              <Wind className="w-4 h-4 text-cyan-500" />
              Oxygen Saturation
              {healthTrends?.oxygenSaturation && getTrendIcon(healthTrends.oxygenSaturation)}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold mb-2">
              <span className={getHealthStatusColor(currentData.oxygenSaturation.level, { low: 95, high: 100 })}>
                {currentData.oxygenSaturation.level}%
              </span>
            </div>
            <div className="space-y-1">
              <Progress value={currentData.oxygenSaturation.level} className="h-1" />
              <Badge variant="outline" className="text-xs">
                {currentData.oxygenSaturation.trend}
              </Badge>
            </div>
          </CardContent>
        </Card>

        {/* Body Temperature */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-sm">
              <Thermometer className="w-4 h-4 text-orange-500" />
              Temperature
              {healthTrends?.temperature && getTrendIcon(healthTrends.temperature)}
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold mb-2">
              <span className={getHealthStatusColor(currentData.bodyTemperature.core, { low: 36.5, high: 37.2 })}>
                {currentData.bodyTemperature.core}°C
              </span>
            </div>
            <div className="space-y-1">
              <div className="text-xs text-muted-foreground">
                Skin: {currentData.bodyTemperature.skin}°C
              </div>
              <Badge variant="outline" className="text-xs">
                {currentData.bodyTemperature.trend}
              </Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Additional Health Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Respiratory Rate */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-sm">
              <Wind className="w-4 h-4 text-green-500" />
              Respiratory Rate
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xl font-bold mb-2">
              {currentData.respiratoryRate.breathsPerMinute}
              <span className="text-sm text-muted-foreground ml-1">breaths/min</span>
            </div>
            <Badge variant="outline" className="text-xs">
              {currentData.respiratoryRate.pattern}
            </Badge>
          </CardContent>
        </Card>

        {/* Hydration Level */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-sm">
              <Droplets className="w-4 h-4 text-blue-500" />
              Hydration Level
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xl font-bold mb-2">
              {currentData.hydration.level}%
            </div>
            <Progress value={currentData.hydration.level} className="h-1 mb-2" />
            <Badge 
              variant="outline" 
              className={`text-xs ${
                currentData.hydration.status === 'severe_dehydration' ? 'border-red-500 text-red-500' :
                currentData.hydration.status === 'moderate_dehydration' ? 'border-orange-500 text-orange-500' :
                currentData.hydration.status === 'mild_dehydration' ? 'border-yellow-500 text-yellow-500' :
                'border-green-500 text-green-500'
              }`}
            >
              {currentData.hydration.status.replace('_', ' ')}
            </Badge>
          </CardContent>
        </Card>

        {/* Muscle Mass */}
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="flex items-center gap-2 text-sm">
              <Dumbbell className="w-4 h-4 text-purple-500" />
              Muscle Mass
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-xl font-bold mb-2">
              {currentData.muscleMass.percentage}%
            </div>
            <div className="space-y-1">
              <Progress value={currentData.muscleMass.percentage} className="h-1" />
              <Badge variant="outline" className="text-xs">
                {currentData.muscleMass.trend}
              </Badge>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Space-Specific Health Metrics */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-indigo-500" />
            Space Environment Health Impact
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {/* Radiation Exposure */}
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-yellow-500" />
                <span className="font-medium text-sm">Radiation</span>
              </div>
              <div className="text-lg font-bold">
                {spaceMetrics.radiationExposure.daily.toFixed(3)} mSv/day
              </div>
              <div className="text-xs text-muted-foreground">
                Total: {spaceMetrics.radiationExposure.total.toFixed(1)} mSv
              </div>
              <Progress 
                value={(spaceMetrics.radiationExposure.total / spaceMetrics.radiationExposure.limit) * 100} 
                className="h-1" 
              />
              <Badge 
                variant="outline" 
                className={`text-xs ${
                  spaceMetrics.radiationExposure.riskLevel === 'critical' ? 'border-red-500 text-red-500' :
                  spaceMetrics.radiationExposure.riskLevel === 'high' ? 'border-orange-500 text-orange-500' :
                  spaceMetrics.radiationExposure.riskLevel === 'moderate' ? 'border-yellow-500 text-yellow-500' :
                  'border-green-500 text-green-500'
                }`}
              >
                {spaceMetrics.radiationExposure.riskLevel} risk
              </Badge>
            </div>

            {/* Fluid Shift */}
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Droplets className="w-4 h-4 text-blue-500" />
                <span className="font-medium text-sm">Fluid Shift</span>
              </div>
              <div className="text-sm space-y-1">
                <div>Upper: +{spaceMetrics.fluidShift.upperBody.toFixed(1)}%</div>
                <div>Lower: {spaceMetrics.fluidShift.lowerBody.toFixed(1)}%</div>
                <div>ICP: {spaceMetrics.fluidShift.intracranial.toFixed(1)}</div>
              </div>
            </div>

            {/* Vestibular Function */}
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Brain className="w-4 h-4 text-purple-500" />
                <span className="font-medium text-sm">Balance</span>
              </div>
              <div className="text-lg font-bold">
                {spaceMetrics.vestibularFunction.balanceScore}%
              </div>
              <div className="text-xs text-muted-foreground">
                Orientation: {spaceMetrics.vestibularFunction.spatialOrientation}%
              </div>
              <Badge variant="outline" className="text-xs">
                {spaceMetrics.vestibularFunction.adaptationStatus}
              </Badge>
            </div>

            {/* Circadian Rhythm */}
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <Moon className="w-4 h-4 text-indigo-500" />
                <span className="font-medium text-sm">Sleep Cycle</span>
              </div>
              <div className="text-sm space-y-1">
                <div>Phase Shift: {spaceMetrics.circadianRhythm.phaseShift.toFixed(1)}h</div>
                <div>Melatonin: {spaceMetrics.circadianRhythm.melatoninLevel.toFixed(0)}%</div>
                <div>Quality: {spaceMetrics.circadianRhythm.sleepQuality}%</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Sensor Status */}
      {sensorStatus && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Stethoscope className="w-5 h-5 text-gray-500" />
              Sensor Status
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {sensorStatus.sensors.map((sensor: any, index: number) => (
                <div key={index} className="text-center">
                  <div className="w-3 h-3 bg-green-500 rounded-full mx-auto mb-2" />
                  <div className="text-sm font-medium">{sensor.name}</div>
                  <div className="text-xs text-muted-foreground">
                    {sensor.accuracy}% accuracy
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 text-sm text-muted-foreground">
              Data Points Collected: {sensorStatus.dataPoints}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
