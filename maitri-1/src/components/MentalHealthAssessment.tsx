import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Progress } from './ui/progress';
import { Slider } from './ui/slider';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { 
  Brain, 
  Heart, 
  Moon, 
  Zap, 
  Target, 
  Users, 
  AlertTriangle,
  ChevronRight,
  Activity
} from 'lucide-react';
import { MentalHealthAssessment as Assessment } from '../types/session';

interface MentalHealthAssessmentProps {
  onComplete: (assessment: Assessment) => void;
}

export function MentalHealthAssessment({ onComplete }: MentalHealthAssessmentProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [assessment, setAssessment] = useState<Partial<Assessment>>({
    responses: []
  });

  const assessmentSteps = [
    {
      title: "How are you feeling today?",
      subtitle: "Let's start with your overall mood",
      icon: Heart,
      type: "slider" as const,
      key: "mood",
      range: [0, 100],
      labels: ["Very Low", "Low", "Neutral", "Good", "Excellent"]
    },
    {
      title: "What's your stress level?",
      subtitle: "Rate your current stress from daily activities",
      icon: AlertTriangle,
      type: "slider" as const,
      key: "stress",
      range: [0, 100],
      labels: ["No Stress", "Mild", "Moderate", "High", "Overwhelming"]
    },
    {
      title: "How's your energy today?",
      subtitle: "Physical and mental energy levels",
      icon: Zap,
      type: "slider" as const,
      key: "energy",
      range: [0, 100],
      labels: ["Exhausted", "Low", "Moderate", "High", "Energetic"]
    },
    {
      title: "Any anxiety or worry?",
      subtitle: "Rate your anxiety about mission tasks or personal concerns",
      icon: Brain,
      type: "slider" as const,
      key: "anxiety",
      range: [0, 100],
      labels: ["None", "Slight", "Moderate", "High", "Severe"]
    },
    {
      title: "How's your focus?",
      subtitle: "Ability to concentrate on tasks",
      icon: Target,
      type: "slider" as const,
      key: "focus",
      range: [0, 100],
      labels: ["Can't Focus", "Poor", "Average", "Good", "Excellent"]
    },
    {
      title: "Sleep quality last night?",
      subtitle: "How well did you sleep?",
      icon: Moon,
      type: "slider" as const,
      key: "sleepQuality",
      range: [0, 100],
      labels: ["Terrible", "Poor", "Fair", "Good", "Refreshing"]
    },
    {
      title: "Current workload feeling?",
      subtitle: "How manageable is your current workload?",
      icon: Activity,
      type: "slider" as const,
      key: "workload",
      range: [0, 100],
      labels: ["Overwhelming", "Heavy", "Manageable", "Light", "Very Light"]
    },
    {
      title: "Social connection",
      subtitle: "How connected do you feel to your crew/family?",
      icon: Users,
      type: "slider" as const,
      key: "socialConnection",
      range: [0, 100],
      labels: ["Isolated", "Lonely", "Neutral", "Connected", "Very Connected"]
    },
    {
      title: "What's on your mind?",
      subtitle: "Share any specific thoughts or concerns (optional)",
      icon: Brain,
      type: "text" as const,
      key: "openThoughts"
    }
  ];

  const currentStepData = assessmentSteps[currentStep];
  const progress = ((currentStep + 1) / assessmentSteps.length) * 100;

  const updateAssessment = (key: string, value: number | string) => {
    setAssessment(prev => {
      const newAssessment = { ...prev, [key]: value };
      
      // Add to responses array
      const newResponse = {
        question: currentStepData.title,
        answer: value,
        category: key
      };
      
      const updatedResponses = [...(prev.responses || [])];
      const existingIndex = updatedResponses.findIndex(r => r.category === key);
      
      if (existingIndex >= 0) {
        updatedResponses[existingIndex] = newResponse;
      } else {
        updatedResponses.push(newResponse);
      }
      
      return { ...newAssessment, responses: updatedResponses };
    });
  };

  const handleNext = () => {
    if (currentStep < assessmentSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Complete assessment
      const completedAssessment: Assessment = {
        stress: assessment.stress || 0,
        energy: assessment.energy || 0,
        mood: assessment.mood || 0,
        anxiety: assessment.anxiety || 0,
        focus: assessment.focus || 0,
        sleepQuality: assessment.sleepQuality || 0,
        workload: assessment.workload || 0,
        socialConnection: assessment.socialConnection || 0,
        responses: assessment.responses || []
      };
      onComplete(completedAssessment);
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const canProceed = () => {
    const key = currentStepData.key;
    if (currentStepData.type === 'text') {
      return true; // Text is optional
    }
    return assessment[key as keyof typeof assessment] !== undefined;
  };

  const Icon = currentStepData.icon;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 flex items-center justify-center p-6 relative overflow-hidden">
      {/* Calming background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl floating"></div>
        <div className="absolute top-3/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl floating" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/2 left-3/4 w-48 h-48 bg-teal-500/10 rounded-full blur-3xl floating" style={{ animationDelay: '4s' }}></div>
        
        {/* Twinkling stars */}
        <div className="absolute top-[10%] left-[20%] w-2 h-2 bg-white rounded-full gentle-pulse"></div>
        <div className="absolute top-[30%] right-[15%] w-1 h-1 bg-blue-300 rounded-full gentle-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute bottom-[20%] left-[10%] w-1.5 h-1.5 bg-purple-300 rounded-full gentle-pulse" style={{ animationDelay: '3s' }}></div>
        <div className="absolute top-[60%] left-[80%] w-1 h-1 bg-teal-300 rounded-full gentle-pulse" style={{ animationDelay: '2.5s' }}></div>
        <div className="absolute bottom-[40%] right-[30%] w-2 h-2 bg-yellow-300 rounded-full gentle-pulse" style={{ animationDelay: '1.5s' }}></div>
      </div>
      
      <div className="w-full max-w-2xl relative z-10">
        {/* Progress Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl flex items-center justify-center">
              <Brain className="w-7 h-7 text-white" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-white">Mental Health Check-in</h1>
              <p className="text-blue-200 text-sm">Step {currentStep + 1} of {assessmentSteps.length}</p>
            </div>
          </div>
          
          <div className="w-full bg-black/20 rounded-full h-2 mb-2">
            <div 
              className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
          <p className="text-blue-200 text-sm">{Math.round(progress)}% Complete</p>
        </div>

        {/* Assessment Card */}
        <Card className="bg-black/20 backdrop-blur-sm border-white/10 soft-glow">
          <CardHeader className="text-center pb-6">
            <div className="flex items-center justify-center mb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500/20 to-purple-600/20 rounded-full flex items-center justify-center">
                <Icon className="w-8 h-8 text-blue-400" />
              </div>
            </div>
            <CardTitle className="text-2xl text-white mb-2">
              {currentStepData.title}
            </CardTitle>
            <p className="text-blue-200">
              {currentStepData.subtitle}
            </p>
          </CardHeader>
          
          <CardContent className="space-y-6">
            {currentStepData.type === 'slider' && (
              <div className="space-y-6">
                <div className="px-4">
                  <Slider
                    defaultValue={[assessment[currentStepData.key as keyof typeof assessment] as number || 50]}
                    max={100}
                    step={1}
                    onValueChange={(value) => updateAssessment(currentStepData.key, value[0])}
                    className="w-full"
                  />
                </div>
                
                <div className="flex justify-between text-sm text-blue-200 px-2">
                  {currentStepData.labels?.map((label, index) => (
                    <span key={index} className="text-center flex-1 first:text-left last:text-right">
                      {label}
                    </span>
                  ))}
                </div>
                
                <div className="text-center">
                  <div className="inline-flex items-center gap-2 bg-blue-500/20 px-4 py-2 rounded-lg">
                    <span className="text-blue-200">Current value:</span>
                    <span className="text-white font-bold">
                      {assessment[currentStepData.key as keyof typeof assessment] || 50}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {currentStepData.type === 'text' && (
              <div className="space-y-4">
                <Textarea
                  placeholder="Share your thoughts, concerns, or anything else on your mind..."
                  value={assessment[currentStepData.key as keyof typeof assessment] as string || ''}
                  onChange={(e) => updateAssessment(currentStepData.key, e.target.value)}
                  className="bg-white/10 border-white/20 text-white placeholder:text-white/50 min-h-32"
                />
                <p className="text-sm text-blue-200">
                  This is completely optional and confidential. You can skip this step.
                </p>
              </div>
            )}

            {/* Navigation */}
            <div className="flex justify-between pt-6">
              <Button
                variant="outline"
                onClick={handlePrevious}
                disabled={currentStep === 0}
                className="bg-white/10 border-white/20 text-white hover:bg-white/20 transition-all duration-300"
              >
                Previous
              </Button>
              
              <Button
                onClick={handleNext}
                disabled={!canProceed()}
                className="bg-blue-600 hover:bg-blue-700 text-white transition-all duration-300 transform hover:scale-105"
              >
                {currentStep === assessmentSteps.length - 1 ? 'Start Chat Session' : 'Next'}
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Quick Stats Preview */}
        {currentStep > 2 && (
          <Card className="mt-6 bg-black/10 backdrop-blur-sm border-white/10">
            <CardContent className="p-4">
              <h3 className="text-white font-medium mb-3">Your Assessment So Far</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {Object.entries(assessment).filter(([key, value]) => 
                  typeof value === 'number' && key !== 'responses'
                ).map(([key, value]) => (
                  <div key={key} className="text-center">
                    <div className="text-xs text-blue-200 capitalize mb-1">
                      {key.replace(/([A-Z])/g, ' $1').trim()}
                    </div>
                    <Progress value={value as number} className="h-2 mb-1" />
                    <div className="text-xs text-white">{value}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}