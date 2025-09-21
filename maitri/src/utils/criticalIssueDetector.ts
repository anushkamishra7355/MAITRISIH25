import { EmotionData } from '../types';
import { MentalHealthAssessment } from '../types/session';

export interface CriticalIssue {
  id: string;
  type: 'psychological_crisis' | 'extreme_stress' | 'isolation_distress' | 'medical_concern' | 'mission_impact';
  severity: 'high' | 'critical' | 'emergency';
  timestamp: Date;
  description: string;
  indicators: string[];
  recommendedActions: string[];
  autoReported: boolean;
}

export class CriticalIssueDetector {
  private static instance: CriticalIssueDetector;
  private issueHistory: CriticalIssue[] = [];
  private alertThresholds = {
    stressLevel: 80,
    anxietyLevel: 85,
    isolationLevel: 70,
    criticalEmotionDuration: 5, // minutes
    consecutiveNegativeResponses: 3
  };

  static getInstance(): CriticalIssueDetector {
    if (!CriticalIssueDetector.instance) {
      CriticalIssueDetector.instance = new CriticalIssueDetector();
    }
    return CriticalIssueDetector.instance;
  }

  analyzeForCriticalIssues(
    currentEmotion: EmotionData,
    assessmentData?: MentalHealthAssessment,
    messageHistory: string[] = [],
    sessionDuration: number = 0
  ): CriticalIssue | null {
    
    const issues: Partial<CriticalIssue>[] = [];

    // Check for psychological crisis indicators
    if (this.isPsychologicalCrisis(currentEmotion, messageHistory)) {
      issues.push({
        type: 'psychological_crisis',
        severity: 'emergency',
        description: 'Potential psychological crisis detected based on emotional indicators and communication patterns',
        indicators: this.getCrisisIndicators(currentEmotion, messageHistory),
        recommendedActions: [
          'Immediate psychological support intervention',
          'Contact ground control emergency team',
          'Activate crisis response protocol',
          'Provide immediate calming techniques'
        ],
        autoReported: true
      });
    }

    // Check for extreme stress
    if (this.isExtremeStress(currentEmotion, assessmentData)) {
      issues.push({
        type: 'extreme_stress',
        severity: 'critical',
        description: 'Extreme stress levels detected that may impact mission performance and wellbeing',
        indicators: this.getStressIndicators(currentEmotion, assessmentData),
        recommendedActions: [
          'Immediate stress intervention',
          'Breathing exercises and relaxation techniques',
          'Consider mission workload adjustment',
          'Monitor for escalation'
        ],
        autoReported: true
      });
    }

    // Check for isolation distress
    if (this.isIsolationDistress(assessmentData, sessionDuration)) {
      issues.push({
        type: 'isolation_distress',
        severity: 'high',
        description: 'Signs of isolation-related psychological distress detected',
        indicators: this.getIsolationIndicators(assessmentData, sessionDuration),
        recommendedActions: [
          'Increase social connection opportunities',
          'Schedule regular check-ins with ground control',
          'Engage in group activities when possible',
          'Monitor social interaction patterns'
        ],
        autoReported: true
      });
    }

    // Check for medical concerns
    if (this.isMedicalConcern(currentEmotion, assessmentData)) {
      issues.push({
        type: 'medical_concern',
        severity: 'critical',
        description: 'Emotional indicators suggest potential medical attention needed',
        indicators: this.getMedicalIndicators(currentEmotion, assessmentData),
        recommendedActions: [
          'Contact medical team immediately',
          'Monitor vital signs closely',
          'Prepare for potential medical intervention',
          'Document all symptoms and behaviors'
        ],
        autoReported: true
      });
    }

    // Check for mission impact
    if (this.isMissionImpact(currentEmotion, assessmentData)) {
      issues.push({
        type: 'mission_impact',
        severity: 'high',
        description: 'Current psychological state may impact mission objectives',
        indicators: this.getMissionImpactIndicators(currentEmotion, assessmentData),
        recommendedActions: [
          'Assess mission readiness',
          'Consider task reassignment if necessary',
          'Implement additional support measures',
          'Monitor performance metrics closely'
        ],
        autoReported: true
      });
    }

    // Return the most severe issue
    if (issues.length > 0) {
      const mostSevere = issues.reduce((prev, current) => {
        const severityOrder = { emergency: 3, critical: 2, high: 1 };
        return severityOrder[current.severity!] > severityOrder[prev.severity!] ? current : prev;
      });

      const criticalIssue: CriticalIssue = {
        id: `issue_${Date.now()}`,
        timestamp: new Date(),
        ...mostSevere
      } as CriticalIssue;

      this.issueHistory.push(criticalIssue);
      return criticalIssue;
    }

    return null;
  }

  private isPsychologicalCrisis(emotion: EmotionData, messageHistory: string[]): boolean {
    // Check for critical emotional state
    if (emotion.overall === 'critical') return true;

    // Check for extreme stress indicators
    if (emotion.voice.stress > 90) return true;

    // Check for crisis language in messages
    const crisisKeywords = ['help', 'emergency', 'can\'t', 'overwhelmed', 'crisis', 'panic', 'suicide', 'hurt', 'end'];
    const recentMessages = messageHistory.slice(-5);
    const crisisMessageCount = recentMessages.filter(msg => 
      crisisKeywords.some(keyword => msg.toLowerCase().includes(keyword))
    ).length;

    return crisisMessageCount >= 2;
  }

  private isExtremeStress(emotion: EmotionData, assessmentData?: MentalHealthAssessment): boolean {
    // High stress levels
    if (emotion.voice.stress > this.alertThresholds.stressLevel) return true;

    // High anxiety from assessment
    if (assessmentData && assessmentData.anxiety > this.alertThresholds.anxietyLevel) return true;

    // Multiple negative emotional indicators
    const negativeIndicators = [
      emotion.facial.sadness > 60,
      emotion.facial.anger > 50,
      emotion.facial.fear > 60,
      emotion.voice.confidence < 30
    ];

    return negativeIndicators.filter(Boolean).length >= 3;
  }

  private isIsolationDistress(assessmentData?: MentalHealthAssessment, sessionDuration: number = 0): boolean {
    if (!assessmentData) return false;

    // Low social connection
    if (assessmentData.socialConnection < this.alertThresholds.isolationLevel) return true;

    // Long session duration with minimal interaction
    if (sessionDuration > 60 && assessmentData.socialConnection < 50) return true;

    return false;
  }

  private isMedicalConcern(emotion: EmotionData, assessmentData?: MentalHealthAssessment): boolean {
    // Extreme emotional volatility
    const emotionalVolatility = Math.abs(emotion.facial.happiness - emotion.facial.sadness) > 80;
    
    // Very low energy levels
    const lowEnergy = emotion.voice.energy < 20;

    // Assessment indicators
    const assessmentConcerns = assessmentData && (
      assessmentData.energy < 20 ||
      assessmentData.focus < 20 ||
      assessmentData.mood < 20
    );

    return emotionalVolatility || lowEnergy || assessmentConcerns;
  }

  private isMissionImpact(emotion: EmotionData, assessmentData?: MentalHealthAssessment): boolean {
    // Very low confidence
    if (emotion.voice.confidence < 25) return true;

    // Assessment-based mission readiness concerns
    if (assessmentData) {
      const missionReadiness = (assessmentData.focus + assessmentData.energy + assessmentData.mood) / 3;
      if (missionReadiness < 40) return true;
    }

    return false;
  }

  private getCrisisIndicators(emotion: EmotionData, messageHistory: string[]): string[] {
    const indicators: string[] = [];
    
    if (emotion.overall === 'critical') indicators.push('Critical emotional state detected');
    if (emotion.voice.stress > 90) indicators.push('Extreme stress levels');
    if (emotion.facial.sadness > 80) indicators.push('High sadness indicators');
    if (emotion.facial.anger > 70) indicators.push('Elevated anger levels');
    if (emotion.voice.confidence < 20) indicators.push('Very low confidence');
    
    const crisisKeywords = ['help', 'emergency', 'crisis', 'panic', 'suicide'];
    const hasCrisisLanguage = messageHistory.some(msg => 
      crisisKeywords.some(keyword => msg.toLowerCase().includes(keyword))
    );
    if (hasCrisisLanguage) indicators.push('Crisis language detected in communication');

    return indicators;
  }

  private getStressIndicators(emotion: EmotionData, assessmentData?: MentalHealthAssessment): string[] {
    const indicators: string[] = [];
    
    if (emotion.voice.stress > this.alertThresholds.stressLevel) indicators.push('High stress levels');
    if (emotion.voice.energy < 40) indicators.push('Low energy levels');
    if (emotion.facial.happiness < 30) indicators.push('Low happiness indicators');
    if (assessmentData && assessmentData.anxiety > this.alertThresholds.anxietyLevel) {
      indicators.push('High anxiety levels from assessment');
    }

    return indicators;
  }

  private getIsolationIndicators(assessmentData?: MentalHealthAssessment, sessionDuration: number = 0): string[] {
    const indicators: string[] = [];
    
    if (assessmentData && assessmentData.socialConnection < this.alertThresholds.isolationLevel) {
      indicators.push('Low social connection score');
    }
    if (sessionDuration > 60) indicators.push('Extended session duration');
    if (assessmentData && assessmentData.workload > 80) {
      indicators.push('High workload contributing to isolation');
    }

    return indicators;
  }

  private getMedicalIndicators(emotion: EmotionData, assessmentData?: MentalHealthAssessment): string[] {
    const indicators: string[] = [];
    
    if (emotion.voice.energy < 20) indicators.push('Very low energy levels');
    if (emotion.voice.confidence < 25) indicators.push('Extremely low confidence');
    if (assessmentData && assessmentData.energy < 20) indicators.push('Critical energy levels');
    if (assessmentData && assessmentData.focus < 20) indicators.push('Severely impaired focus');

    return indicators;
  }

  private getMissionImpactIndicators(emotion: EmotionData, assessmentData?: MentalHealthAssessment): string[] {
    const indicators: string[] = [];
    
    if (emotion.voice.confidence < 25) indicators.push('Very low confidence affecting performance');
    if (assessmentData) {
      const missionReadiness = (assessmentData.focus + assessmentData.energy + assessmentData.mood) / 3;
      if (missionReadiness < 40) indicators.push('Low mission readiness score');
    }

    return indicators;
  }

  // Get issue history
  getIssueHistory(): CriticalIssue[] {
    return [...this.issueHistory];
  }

  // Clear issue history
  clearIssueHistory(): void {
    this.issueHistory = [];
  }

  // Get alert thresholds
  getAlertThresholds() {
    return { ...this.alertThresholds };
  }

  // Update alert thresholds
  updateAlertThresholds(newThresholds: Partial<typeof this.alertThresholds>): void {
    this.alertThresholds = { ...this.alertThresholds, ...newThresholds };
  }
}

export const criticalIssueDetector = CriticalIssueDetector.getInstance();
