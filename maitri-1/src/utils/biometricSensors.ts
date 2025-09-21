// Advanced Biometric Sensors Integration for Astronauts
export interface BiometricData {
  timestamp: Date;
  heartRate: {
    current: number;
    resting: number;
    max: number;
    variability: number;
    rhythm: 'normal' | 'irregular' | 'tachycardia' | 'bradycardia';
  };
  bloodPressure: {
    systolic: number;
    diastolic: number;
    mean: number;
    category: 'normal' | 'elevated' | 'high_stage1' | 'high_stage2' | 'crisis';
  };
  oxygenSaturation: {
    level: number;
    trend: 'stable' | 'declining' | 'improving';
  };
  bodyTemperature: {
    core: number;
    skin: number;
    trend: 'normal' | 'elevated' | 'fever' | 'hypothermia';
  };
  respiratoryRate: {
    breathsPerMinute: number;
    pattern: 'normal' | 'rapid' | 'shallow' | 'irregular';
  };
  hydration: {
    level: number; // percentage
    status: 'optimal' | 'mild_dehydration' | 'moderate_dehydration' | 'severe_dehydration';
  };
  muscleMass: {
    percentage: number;
    trend: 'stable' | 'gaining' | 'losing';
  };
  boneDensity: {
    score: number;
    risk: 'low' | 'moderate' | 'high';
  };
}

export interface SpaceSpecificMetrics {
  radiationExposure: {
    daily: number; // millisieverts
    total: number;
    limit: number;
    riskLevel: 'low' | 'moderate' | 'high' | 'critical';
  };
  fluidShift: {
    upperBody: number; // percentage increase
    lowerBody: number; // percentage decrease
    intracranial: number; // pressure
  };
  vestibularFunction: {
    balanceScore: number;
    spatialOrientation: number;
    adaptationStatus: 'adapting' | 'adapted' | 'maladapted';
  };
  circadianRhythm: {
    phaseShift: number; // hours
    melatoninLevel: number;
    sleepQuality: number;
  };
}

export class BiometricSensorManager {
  private static instance: BiometricSensorManager;
  private sensors: Map<string, any> = new Map();
  private dataHistory: BiometricData[] = [];
  private spaceMetrics: SpaceSpecificMetrics | null = null;
  private isMonitoring = false;

  static getInstance(): BiometricSensorManager {
    if (!BiometricSensorManager.instance) {
      BiometricSensorManager.instance = new BiometricSensorManager();
    }
    return BiometricSensorManager.instance;
  }

  constructor() {
    this.initializeSpaceMetrics();
  }

  private initializeSpaceMetrics(): void {
    this.spaceMetrics = {
      radiationExposure: {
        daily: 0.5, // Typical ISS exposure
        total: 0,
        limit: 1000, // Annual limit in mSv
        riskLevel: 'low'
      },
      fluidShift: {
        upperBody: 0,
        lowerBody: 0,
        intracranial: 0
      },
      vestibularFunction: {
        balanceScore: 100,
        spatialOrientation: 100,
        adaptationStatus: 'adapting'
      },
      circadianRhythm: {
        phaseShift: 0,
        melatoninLevel: 50,
        sleepQuality: 85
      }
    };
  }

  // Initialize biometric sensors
  async initializeSensors(): Promise<boolean> {
    try {
      // Simulate sensor initialization
      console.log('Initializing biometric sensors...');
      
      // Heart rate sensor
      this.sensors.set('heartRate', {
        type: 'optical',
        accuracy: 99.5,
        range: [30, 220]
      });

      // Blood pressure sensor
      this.sensors.set('bloodPressure', {
        type: 'oscillometric',
        accuracy: 98.0,
        range: [50, 300]
      });

      // Oxygen saturation sensor
      this.sensors.set('oxygenSaturation', {
        type: 'pulse_oximetry',
        accuracy: 99.0,
        range: [70, 100]
      });

      // Temperature sensors
      this.sensors.set('temperature', {
        type: 'infrared',
        accuracy: 99.8,
        range: [35, 42]
      });

      // Respiratory rate sensor
      this.sensors.set('respiratory', {
        type: 'impedance',
        accuracy: 95.0,
        range: [8, 40]
      });

      console.log('All biometric sensors initialized successfully');
      return true;
    } catch (error) {
      console.error('Failed to initialize sensors:', error);
      return false;
    }
  }

  // Start continuous monitoring
  startMonitoring(): void {
    if (this.isMonitoring) return;
    
    this.isMonitoring = true;
    console.log('Starting continuous biometric monitoring...');
    
    // Simulate continuous data collection
    const monitoringInterval = setInterval(() => {
      if (!this.isMonitoring) {
        clearInterval(monitoringInterval);
        return;
      }
      
      this.collectBiometricData();
    }, 5000); // Collect data every 5 seconds
  }

  // Stop monitoring
  stopMonitoring(): void {
    this.isMonitoring = false;
    console.log('Biometric monitoring stopped');
  }

  // Collect current biometric data
  private collectBiometricData(): void {
    const data: BiometricData = {
      timestamp: new Date(),
      heartRate: this.generateHeartRateData(),
      bloodPressure: this.generateBloodPressureData(),
      oxygenSaturation: this.generateOxygenData(),
      bodyTemperature: this.generateTemperatureData(),
      respiratoryRate: this.generateRespiratoryData(),
      hydration: this.generateHydrationData(),
      muscleMass: this.generateMuscleMassData(),
      boneDensity: this.generateBoneDensityData()
    };

    this.dataHistory.push(data);
    
    // Keep only last 1000 readings
    if (this.dataHistory.length > 1000) {
      this.dataHistory = this.dataHistory.slice(-1000);
    }

    // Update space-specific metrics
    this.updateSpaceMetrics(data);
  }

  // Generate realistic heart rate data
  private generateHeartRateData() {
    const baseRate = 65 + Math.random() * 20; // 65-85 BPM
    const variability = Math.random() * 10;
    
    return {
      current: Math.round(baseRate + (Math.random() - 0.5) * 10),
      resting: Math.round(baseRate - 10),
      max: Math.round(baseRate + 50),
      variability: Math.round(variability),
      rhythm: this.determineHeartRhythm(baseRate)
    };
  }

  private determineHeartRhythm(rate: number): 'normal' | 'irregular' | 'tachycardia' | 'bradycardia' {
    if (rate > 100) return 'tachycardia';
    if (rate < 60) return 'bradycardia';
    if (Math.random() < 0.05) return 'irregular'; // 5% chance of irregular
    return 'normal';
  }

  // Generate blood pressure data
  private generateBloodPressureData() {
    const systolic = 110 + Math.random() * 20; // 110-130
    const diastolic = 70 + Math.random() * 10; // 70-80
    const mean = (systolic + 2 * diastolic) / 3;
    
    return {
      systolic: Math.round(systolic),
      diastolic: Math.round(diastolic),
      mean: Math.round(mean),
      category: this.categorizeBloodPressure(systolic, diastolic)
    };
  }

  private categorizeBloodPressure(systolic: number, diastolic: number): 'normal' | 'elevated' | 'high_stage1' | 'high_stage2' | 'crisis' {
    if (systolic >= 180 || diastolic >= 120) return 'crisis';
    if (systolic >= 140 || diastolic >= 90) return 'high_stage2';
    if (systolic >= 130 || diastolic >= 80) return 'high_stage1';
    if (systolic >= 120) return 'elevated';
    return 'normal';
  }

  // Generate oxygen saturation data
  private generateOxygenData() {
    const level = 95 + Math.random() * 4; // 95-99%
    
    return {
      level: Math.round(level),
      trend: Math.random() < 0.1 ? 'declining' : 'stable'
    };
  }

  // Generate temperature data
  private generateTemperatureData() {
    const core = 36.5 + Math.random() * 0.5; // 36.5-37.0°C
    const skin = core - 0.5 - Math.random() * 0.5;
    
    return {
      core: Math.round(core * 10) / 10,
      skin: Math.round(skin * 10) / 10,
      trend: core > 37.2 ? 'elevated' : 'normal'
    };
  }

  // Generate respiratory rate data
  private generateRespiratoryData() {
    const rate = 12 + Math.random() * 8; // 12-20 breaths/min
    
    return {
      breathsPerMinute: Math.round(rate),
      pattern: rate > 20 ? 'rapid' : rate < 12 ? 'shallow' : 'normal'
    };
  }

  // Generate hydration data
  private generateHydrationData() {
    const level = 60 + Math.random() * 30; // 60-90%
    
    return {
      level: Math.round(level),
      status: level > 80 ? 'optimal' : 
              level > 70 ? 'mild_dehydration' :
              level > 60 ? 'moderate_dehydration' : 'severe_dehydration'
    };
  }

  // Generate muscle mass data
  private generateMuscleMassData() {
    const percentage = 40 + Math.random() * 20; // 40-60%
    
    return {
      percentage: Math.round(percentage),
      trend: Math.random() < 0.3 ? 'losing' : 'stable'
    };
  }

  // Generate bone density data
  private generateBoneDensityData() {
    const score = 0.8 + Math.random() * 0.3; // 0.8-1.1
    
    return {
      score: Math.round(score * 100) / 100,
      risk: score < 0.9 ? 'high' : score < 1.0 ? 'moderate' : 'low'
    };
  }

  // Update space-specific metrics
  private updateSpaceMetrics(data: BiometricData): void {
    if (!this.spaceMetrics) return;

    // Update radiation exposure (simulate daily accumulation)
    this.spaceMetrics.radiationExposure.daily += 0.001; // 0.001 mSv per reading
    this.spaceMetrics.radiationExposure.total += 0.001;
    
    // Update risk level based on total exposure
    if (this.spaceMetrics.radiationExposure.total > 100) {
      this.spaceMetrics.radiationExposure.riskLevel = 'critical';
    } else if (this.spaceMetrics.radiationExposure.total > 50) {
      this.spaceMetrics.radiationExposure.riskLevel = 'high';
    } else if (this.spaceMetrics.radiationExposure.total > 20) {
      this.spaceMetrics.radiationExposure.riskLevel = 'moderate';
    }

    // Update fluid shift based on heart rate and blood pressure
    if (data.heartRate.current > 80) {
      this.spaceMetrics.fluidShift.upperBody += 0.1;
      this.spaceMetrics.fluidShift.lowerBody -= 0.1;
    }

    // Update vestibular function based on balance
    if (data.heartRate.rhythm === 'irregular') {
      this.spaceMetrics.vestibularFunction.balanceScore -= 1;
    }

    // Update circadian rhythm
    const hour = new Date().getHours();
    if (hour >= 22 || hour <= 6) {
      this.spaceMetrics.circadianRhythm.melatoninLevel += 1;
    } else {
      this.spaceMetrics.circadianRhythm.melatoninLevel -= 0.5;
    }
  }

  // Get current biometric data
  getCurrentData(): BiometricData | null {
    return this.dataHistory.length > 0 ? this.dataHistory[this.dataHistory.length - 1] : null;
  }

  // Get data history
  getDataHistory(limit: number = 100): BiometricData[] {
    return this.dataHistory.slice(-limit);
  }

  // Get space-specific metrics
  getSpaceMetrics(): SpaceSpecificMetrics | null {
    return this.spaceMetrics;
  }

  // Analyze health trends
  analyzeHealthTrends(): any {
    if (this.dataHistory.length < 10) return null;

    const recent = this.dataHistory.slice(-10);
    const trends = {
      heartRate: this.calculateTrend(recent.map(d => d.heartRate.current)),
      bloodPressure: this.calculateTrend(recent.map(d => d.bloodPressure.systolic)),
      temperature: this.calculateTrend(recent.map(d => d.bodyTemperature.core)),
      oxygenSaturation: this.calculateTrend(recent.map(d => d.oxygenSaturation.level)),
      hydration: this.calculateTrend(recent.map(d => d.hydration.level))
    };

    return trends;
  }

  private calculateTrend(values: number[]): 'increasing' | 'decreasing' | 'stable' {
    if (values.length < 2) return 'stable';
    
    const firstHalf = values.slice(0, Math.floor(values.length / 2));
    const secondHalf = values.slice(Math.floor(values.length / 2));
    
    const firstAvg = firstHalf.reduce((sum, val) => sum + val, 0) / firstHalf.length;
    const secondAvg = secondHalf.reduce((sum, val) => sum + val, 0) / secondHalf.length;
    
    const diff = secondAvg - firstAvg;
    
    if (Math.abs(diff) < 0.5) return 'stable';
    return diff > 0 ? 'increasing' : 'decreasing';
  }

  // Detect health anomalies
  detectAnomalies(): any[] {
    const anomalies: any[] = [];
    const current = this.getCurrentData();
    
    if (!current) return anomalies;

    // Heart rate anomalies
    if (current.heartRate.current > 100 || current.heartRate.current < 50) {
      anomalies.push({
        type: 'heart_rate',
        severity: 'high',
        message: `Abnormal heart rate: ${current.heartRate.current} BPM`,
        recommendation: 'Monitor closely and consider medical consultation'
      });
    }

    // Blood pressure anomalies
    if (current.bloodPressure.category === 'crisis') {
      anomalies.push({
        type: 'blood_pressure',
        severity: 'critical',
        message: 'Hypertensive crisis detected',
        recommendation: 'Immediate medical attention required'
      });
    }

    // Oxygen saturation anomalies
    if (current.oxygenSaturation.level < 95) {
      anomalies.push({
        type: 'oxygen_saturation',
        severity: 'high',
        message: `Low oxygen saturation: ${current.oxygenSaturation.level}%`,
        recommendation: 'Check oxygen supply and breathing'
      });
    }

    // Temperature anomalies
    if (current.bodyTemperature.core > 37.5) {
      anomalies.push({
        type: 'temperature',
        severity: 'moderate',
        message: `Elevated body temperature: ${current.bodyTemperature.core}°C`,
        recommendation: 'Monitor for fever and potential infection'
      });
    }

    // Hydration anomalies
    if (current.hydration.status === 'severe_dehydration') {
      anomalies.push({
        type: 'hydration',
        severity: 'high',
        message: 'Severe dehydration detected',
        recommendation: 'Increase fluid intake immediately'
      });
    }

    return anomalies;
  }

  // Get sensor status
  getSensorStatus(): any {
    return {
      isMonitoring: this.isMonitoring,
      sensors: Array.from(this.sensors.entries()).map(([name, config]) => ({
        name,
        ...config
      })),
      dataPoints: this.dataHistory.length,
      lastUpdate: this.dataHistory.length > 0 ? this.dataHistory[this.dataHistory.length - 1].timestamp : null
    };
  }
}

export const biometricSensorManager = BiometricSensorManager.getInstance();
