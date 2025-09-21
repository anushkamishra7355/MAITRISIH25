import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { Alert, AlertDescription } from './ui/alert';
import { 
  Brain, 
  TrendingUp, 
  TrendingDown, 
  AlertTriangle, 
  CheckCircle, 
  Zap, 
  Heart, 
  Shield, 
  Activity, 
  Target,
  BarChart3,
  Calendar,
  Clock,
  Stethoscope
} from 'lucide-react';

interface HealthPrediction {
  id: string;
  type: 'physical' | 'mental' | 'space_adaptation' | 'mission_readiness';
  category: string;
  prediction: string;
  confidence: number; // 0-100
  timeframe: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  recommendations: string[];
  riskFactors: string[];
  preventiveActions: string[];
  timestamp: Date;
}

interface HealthTrend {
  metric: string;
  current: number;
  predicted: number;
  trend: 'improving' | 'stable' | 'declining';
  timeframe: string;
  confidence: number;
}

interface RiskAssessment {
  category: string;
  riskLevel: 'low' | 'moderate' | 'high' | 'critical';
  probability: number;
  impact: string;
  mitigation: string[];
}

export function PredictiveHealthAnalytics() {
  const [predictions, setPredictions] = useState<HealthPrediction[]>([]);
  const [healthTrends, setHealthTrends] = useState<HealthTrend[]>([]);
  const [riskAssessments, setRiskAssessments] = useState<RiskAssessment[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  useEffect(() => {
    generateInitialPredictions();
    generateHealthTrends();
    generateRiskAssessments();
  }, []);

  const generateInitialPredictions = () => {
    const initialPredictions: HealthPrediction[] = [
      {
        id: '1',
        type: 'physical',
        category: 'Muscle Atrophy Risk',
        prediction: 'Moderate risk of muscle mass loss in next 30 days',
        confidence: 78,
        timeframe: '30 days',
        severity: 'medium',
        recommendations: [
          'Increase resistance training frequency',
          'Maintain protein intake above 120g daily',
          'Monitor muscle mass weekly'
        ],
        riskFactors: [
          'Reduced gravity exposure',
          'Insufficient exercise volume',
          'Protein intake below target'
        ],
        preventiveActions: [
          'Implement daily resistance training',
          'Increase protein supplementation',
          'Monitor body composition'
        ],
        timestamp: new Date()
      },
      {
        id: '2',
        type: 'mental',
        category: 'Sleep Quality Decline',
        prediction: 'Sleep quality may decrease by 15% in next 2 weeks',
        confidence: 65,
        timeframe: '2 weeks',
        severity: 'medium',
        recommendations: [
          'Optimize sleep environment',
          'Maintain consistent sleep schedule',
          'Use relaxation techniques'
        ],
        riskFactors: [
          'Irregular light-dark cycles',
          'Increased stress levels',
          'Fluid shift effects'
        ],
        preventiveActions: [
          'Implement blackout curtains',
          'Practice meditation before bed',
          'Monitor sleep metrics daily'
        ],
        timestamp: new Date()
      },
      {
        id: '3',
        type: 'space_adaptation',
        category: 'Vestibular Adaptation',
        prediction: 'Balance function expected to improve by 25% in next 3 weeks',
        confidence: 82,
        timeframe: '3 weeks',
        severity: 'low',
        recommendations: [
          'Continue balance training exercises',
          'Monitor spatial orientation',
          'Practice coordination drills'
        ],
        riskFactors: [
          'Initial space adaptation period',
          'Reduced proprioceptive input'
        ],
        preventiveActions: [
          'Daily balance board training',
          'Vestibular adaptation exercises',
          'Regular orientation assessments'
        ],
        timestamp: new Date()
      },
      {
        id: '4',
        type: 'mission_readiness',
        category: 'Cognitive Performance',
        prediction: 'Cognitive function may decline by 8% in next 45 days',
        confidence: 71,
        timeframe: '45 days',
        severity: 'medium',
        recommendations: [
          'Increase cognitive training',
          'Maintain social connections',
          'Monitor stress levels'
        ],
        riskFactors: [
          'Extended isolation',
          'Monotonous environment',
          'Reduced social interaction'
        ],
        preventiveActions: [
          'Daily cognitive exercises',
          'Regular communication with ground',
          'Varied daily routines'
        ],
        timestamp: new Date()
      }
    ];

    setPredictions(initialPredictions);
  };

  const generateHealthTrends = () => {
    const trends: HealthTrend[] = [
      {
        metric: 'Heart Rate Variability',
        current: 45,
        predicted: 52,
        trend: 'improving',
        timeframe: '2 weeks',
        confidence: 75
      },
      {
        metric: 'Sleep Quality',
        current: 78,
        predicted: 65,
        trend: 'declining',
        timeframe: '1 month',
        confidence: 68
      },
      {
        metric: 'Muscle Mass',
        current: 42,
        predicted: 38,
        trend: 'declining',
        timeframe: '6 weeks',
        confidence: 82
      },
      {
        metric: 'Stress Level',
        current: 35,
        predicted: 48,
        trend: 'declining',
        timeframe: '3 weeks',
        confidence: 71
      },
      {
        metric: 'Cognitive Function',
        current: 88,
        predicted: 81,
        trend: 'declining',
        timeframe: '2 months',
        confidence: 69
      },
      {
        metric: 'Balance Score',
        current: 75,
        predicted: 89,
        trend: 'improving',
        timeframe: '4 weeks',
        confidence: 77
      }
    ];

    setHealthTrends(trends);
  };

  const generateRiskAssessments = () => {
    const assessments: RiskAssessment[] = [
      {
        category: 'Muscle Atrophy',
        riskLevel: 'moderate',
        probability: 65,
        impact: 'Reduced physical performance and mission capability',
        mitigation: [
          'Increase resistance training to 2 hours daily',
          'Monitor protein intake and supplement if needed',
          'Regular body composition assessments'
        ]
      },
      {
        category: 'Bone Density Loss',
        riskLevel: 'high',
        probability: 78,
        impact: 'Increased fracture risk and long-term health issues',
        mitigation: [
          'Implement high-impact exercise protocols',
          'Ensure adequate calcium and vitamin D intake',
          'Monitor bone density monthly'
        ]
      },
      {
        category: 'Sleep Disruption',
        riskLevel: 'moderate',
        probability: 58,
        impact: 'Reduced cognitive function and mission performance',
        mitigation: [
          'Optimize sleep environment and schedule',
          'Use light therapy for circadian regulation',
          'Implement relaxation protocols'
        ]
      },
      {
        category: 'Psychological Stress',
        riskLevel: 'moderate',
        probability: 62,
        impact: 'Mental health decline and mission effectiveness',
        mitigation: [
          'Increase social interaction and support',
          'Implement stress management techniques',
          'Regular psychological assessments'
        ]
      },
      {
        category: 'Radiation Exposure',
        riskLevel: 'low',
        probability: 25,
        impact: 'Long-term cancer risk and cellular damage',
        mitigation: [
          'Monitor radiation levels continuously',
          'Use shielding when possible',
          'Track cumulative exposure'
        ]
      }
    ];

    setRiskAssessments(assessments);
  };

  const runAdvancedAnalysis = () => {
    setIsAnalyzing(true);
    
    // Simulate advanced analysis
    setTimeout(() => {
      // Generate new predictions based on current data
      const newPrediction: HealthPrediction = {
        id: Date.now().toString(),
        type: 'physical',
        category: 'Cardiovascular Adaptation',
        prediction: 'Heart function expected to stabilize within normal parameters',
        confidence: 85,
        timeframe: '2 weeks',
        severity: 'low',
        recommendations: [
          'Continue current exercise regimen',
          'Monitor heart rate variability',
          'Maintain hydration levels'
        ],
        riskFactors: [
          'Fluid shift effects',
          'Reduced gravity impact'
        ],
        preventiveActions: [
          'Regular cardiovascular monitoring',
          'Adequate fluid intake',
          'Consistent exercise routine'
        ],
        timestamp: new Date()
      };

      setPredictions(prev => [newPrediction, ...prev]);
      setIsAnalyzing(false);
    }, 3000);
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'text-red-500 bg-red-50 border-red-200';
      case 'high': return 'text-orange-500 bg-orange-50 border-orange-200';
      case 'medium': return 'text-yellow-500 bg-yellow-50 border-yellow-200';
      case 'low': return 'text-green-500 bg-green-50 border-green-200';
      default: return 'text-gray-500 bg-gray-50 border-gray-200';
    }
  };

  const getRiskLevelColor = (level: string) => {
    switch (level) {
      case 'critical': return 'text-red-500';
      case 'high': return 'text-orange-500';
      case 'moderate': return 'text-yellow-500';
      case 'low': return 'text-green-500';
      default: return 'text-gray-500';
    }
  };

  const getTrendIcon = (trend: string) => {
    switch (trend) {
      case 'improving': return <TrendingUp className="w-4 h-4 text-green-500" />;
      case 'declining': return <TrendingDown className="w-4 h-4 text-red-500" />;
      default: return <Activity className="w-4 h-4 text-gray-500" />;
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'physical': return <Heart className="w-4 h-4 text-red-500" />;
      case 'mental': return <Brain className="w-4 h-4 text-blue-500" />;
      case 'space_adaptation': return <Shield className="w-4 h-4 text-purple-500" />;
      case 'mission_readiness': return <Target className="w-4 h-4 text-green-500" />;
      default: return <Activity className="w-4 h-4 text-gray-500" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Analysis Control */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="w-5 h-5 text-purple-500" />
            Predictive Health Analytics
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">
                AI-powered predictions based on current health data and space environment factors
              </p>
            </div>
            <Button
              onClick={runAdvancedAnalysis}
              disabled={isAnalyzing}
              className="bg-purple-600 hover:bg-purple-700"
            >
              {isAnalyzing ? (
                <>
                  <div className="w-4 h-4 mr-2 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Analyzing...
                </>
              ) : (
                <>
                  <Brain className="w-4 h-4 mr-2" />
                  Run Analysis
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Health Predictions */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="w-5 h-5 text-blue-500" />
            Health Predictions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {predictions.map((prediction) => (
              <div key={prediction.id} className={`p-4 rounded-lg border ${getSeverityColor(prediction.severity)}`}>
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    {getTypeIcon(prediction.type)}
                    <div>
                      <div className="font-medium">{prediction.category}</div>
                      <div className="text-sm text-muted-foreground">
                        {prediction.prediction}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge variant="outline" className="text-xs">
                      {prediction.confidence}% confidence
                    </Badge>
                    <div className="text-xs text-muted-foreground mt-1">
                      {prediction.timeframe}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <h5 className="font-medium text-sm mb-2">Recommendations</h5>
                    <ul className="text-sm space-y-1">
                      {prediction.recommendations.map((rec, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <CheckCircle className="w-3 h-3 mt-0.5 text-green-500" />
                          <span>{rec}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h5 className="font-medium text-sm mb-2">Preventive Actions</h5>
                    <ul className="text-sm space-y-1">
                      {prediction.preventiveActions.map((action, index) => (
                        <li key={index} className="flex items-start gap-2">
                          <Shield className="w-3 h-3 mt-0.5 text-blue-500" />
                          <span>{action}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Health Trends */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-green-500" />
            Health Trends & Projections
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {healthTrends.map((trend, index) => (
              <div key={index} className="flex items-center gap-4 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                <div className="flex items-center gap-2">
                  {getTrendIcon(trend.trend)}
                  <span className="font-medium text-sm">{trend.metric}</span>
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-4">
                    <div className="text-sm">
                      Current: <span className="font-medium">{trend.current}</span>
                    </div>
                    <div className="text-sm">
                      Predicted: <span className="font-medium">{trend.predicted}</span>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {trend.timeframe}
                    </div>
                  </div>
                  <Progress 
                    value={trend.current} 
                    className="h-2 mt-2" 
                  />
                </div>
                <div className="text-right">
                  <Badge variant="outline" className="text-xs">
                    {trend.confidence}% confidence
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Risk Assessments */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <AlertTriangle className="w-5 h-5 text-orange-500" />
            Risk Assessment
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {riskAssessments.map((assessment, index) => (
              <div key={index} className="p-4 border rounded-lg">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full ${getRiskLevelColor(assessment.riskLevel)}`} />
                    <div>
                      <div className="font-medium">{assessment.category}</div>
                      <div className="text-sm text-muted-foreground">
                        {assessment.impact}
                      </div>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge 
                      variant="outline" 
                      className={`text-xs ${getRiskLevelColor(assessment.riskLevel)}`}
                    >
                      {assessment.riskLevel} risk
                    </Badge>
                    <div className="text-sm font-medium mt-1">
                      {assessment.probability}% probability
                    </div>
                  </div>
                </div>

                <div className="mb-3">
                  <Progress value={assessment.probability} className="h-2" />
                </div>

                <div>
                  <h5 className="font-medium text-sm mb-2">Mitigation Strategies</h5>
                  <ul className="text-sm space-y-1">
                    {assessment.mitigation.map((strategy, strategyIndex) => (
                      <li key={strategyIndex} className="flex items-start gap-2">
                        <Shield className="w-3 h-3 mt-0.5 text-blue-500" />
                        <span>{strategy}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* AI Insights */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Stethoscope className="w-5 h-5 text-indigo-500" />
            AI Health Insights
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <Alert>
              <Brain className="w-4 h-4" />
              <AlertDescription>
                <strong>Key Insight:</strong> Your current health trajectory shows optimal adaptation to space environment. 
                Focus on maintaining current exercise and nutrition protocols to prevent muscle atrophy.
              </AlertDescription>
            </Alert>
            
            <Alert>
              <Heart className="w-4 h-4" />
              <AlertDescription>
                <strong>Cardiovascular Health:</strong> Heart rate variability is improving, indicating good autonomic 
                nervous system adaptation. Continue current cardiovascular training regimen.
              </AlertDescription>
            </Alert>
            
            <Alert>
              <Shield className="w-4 h-4" />
              <AlertDescription>
                <strong>Space Adaptation:</strong> Vestibular function is adapting well. Balance training should 
                continue to optimize spatial orientation and coordination.
              </AlertDescription>
            </Alert>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
