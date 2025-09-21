import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { Textarea } from './ui/textarea';
import { Separator } from './ui/separator';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Label } from './ui/label';
import { 
  Brain, 
  Heart, 
  TrendingUp, 
  MessageCircle, 
  Clock, 
  Star,
  Download,
  RefreshCw,
  CheckCircle,
  AlertTriangle,
  Smile,
  Meh,
  Frown
} from 'lucide-react';
import { ChatMessage, EmotionData, MentalHealthAssessment, UserFeedback } from '../types/session';

interface SessionSummaryProps {
  messages: ChatMessage[];
  emotions: EmotionData[];
  assessment: MentalHealthAssessment;
  onComplete: (feedback: UserFeedback) => void;
  onNewSession: () => void;
}

export function SessionSummary({ 
  messages, 
  emotions, 
  assessment, 
  onComplete, 
  onNewSession 
}: SessionSummaryProps) {
  const [feedback, setFeedback] = useState<Partial<UserFeedback>>({
    sessionRating: 0,
    helpfulness: 0,
    aiEmpathy: 0,
    comments: '',
    wouldRecommend: true
  });

  const sessionStats = analyzeSession(messages, emotions, assessment);

  const handleSubmitFeedback = () => {
    const completeFeedback: UserFeedback = {
      sessionRating: feedback.sessionRating || 3,
      helpfulness: feedback.helpfulness || 3,
      aiEmpathy: feedback.aiEmpathy || 3,
      comments: feedback.comments || '',
      wouldRecommend: feedback.wouldRecommend || true
    };
    onComplete(completeFeedback);
  };

  return (
    <div className="h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 relative overflow-hidden">
      {/* Calming background elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 right-1/4 w-64 h-64 bg-green-500/10 rounded-full blur-3xl floating"></div>
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl floating" style={{ animationDelay: '3s' }}></div>
        <div className="absolute top-1/2 right-3/4 w-48 h-48 bg-purple-500/10 rounded-full blur-3xl floating" style={{ animationDelay: '1s' }}></div>
        
        {/* Celebration stars */}
        <div className="absolute top-[15%] left-[25%] w-3 h-3 bg-green-300 rounded-full gentle-pulse"></div>
        <div className="absolute top-[25%] right-[20%] w-2 h-2 bg-blue-300 rounded-full gentle-pulse" style={{ animationDelay: '0.5s' }}></div>
        <div className="absolute bottom-[25%] left-[15%] w-2.5 h-2.5 bg-purple-300 rounded-full gentle-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-[70%] right-[15%] w-2 h-2 bg-yellow-300 rounded-full gentle-pulse" style={{ animationDelay: '1.2s' }}></div>
      </div>
      
      {/* Scrollable content container */}
      <div className="h-full overflow-y-auto overflow-x-hidden">
        <div className="max-w-4xl mx-auto p-6 space-y-6 relative z-10 min-h-full">
          {/* Header */}
          <div className="text-center pt-4">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-blue-600 rounded-xl flex items-center justify-center">
                <CheckCircle className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-white">Session Complete</h1>
                <p className="text-blue-200">Here's your mental health session summary</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pb-8">
            {/* Session Overview */}
            <div className="lg:col-span-2 space-y-6">
              {/* Key Metrics */}
              <Card className="bg-black/20 backdrop-blur-sm border-white/10">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <TrendingUp className="w-5 h-5" />
                    Session Insights
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="text-center">
                      <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center mx-auto mb-2">
                        <Clock className="w-6 h-6 text-blue-400" />
                      </div>
                      <div className="text-2xl font-bold text-white">{sessionStats.duration}</div>
                      <div className="text-sm text-blue-200">Minutes</div>
                    </div>
                    
                    <div className="text-center">
                      <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center mx-auto mb-2">
                        <MessageCircle className="w-6 h-6 text-green-400" />
                      </div>
                      <div className="text-2xl font-bold text-white">{sessionStats.messageCount}</div>
                      <div className="text-sm text-blue-200">Messages</div>
                    </div>
                    
                    <div className="text-center">
                      <div className="w-12 h-12 bg-purple-500/20 rounded-lg flex items-center justify-center mx-auto mb-2">
                        <Heart className="w-6 h-6 text-purple-400" />
                      </div>
                      <div className="text-2xl font-bold text-white">{sessionStats.avgMood}%</div>
                      <div className="text-sm text-blue-200">Avg Mood</div>
                    </div>
                    
                    <div className="text-center">
                      <div className="w-12 h-12 bg-orange-500/20 rounded-lg flex items-center justify-center mx-auto mb-2">
                        <Brain className="w-6 h-6 text-orange-400" />
                      </div>
                      <div className="text-2xl font-bold text-white">{sessionStats.stressReduction}%</div>
                      <div className="text-sm text-blue-200">Stress Relief</div>
                    </div>
                  </div>

                  <Separator className="bg-white/10" />

                  {/* Mood Progression */}
                  <div>
                    <h4 className="text-white font-medium mb-3">Mood Journey During Session</h4>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm text-blue-200">
                        <span>Session Start</span>
                        <span>Session End</span>
                      </div>
                      <div className="relative h-4 bg-black/30 rounded-full overflow-hidden">
                        <div 
                          className="absolute inset-y-0 left-0 bg-gradient-to-r from-orange-500 via-yellow-500 to-green-500 rounded-full transition-all duration-1000"
                          style={{ width: `${sessionStats.moodImprovement}%` }}
                        />
                      </div>
                      <div className="flex items-center gap-2 mt-2">
                        {sessionStats.moodImprovement > 20 ? (
                          <>
                            <Smile className="w-4 h-4 text-green-400" />
                            <span className="text-sm text-green-400">Significant mood improvement detected!</span>
                          </>
                        ) : sessionStats.moodImprovement > 0 ? (
                          <>
                            <Meh className="w-4 h-4 text-yellow-400" />
                            <span className="text-sm text-yellow-400">Slight mood improvement</span>
                          </>
                        ) : (
                          <>
                            <Heart className="w-4 h-4 text-blue-400" />
                            <span className="text-sm text-blue-400">Maintained stable mood</span>
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* AI Analysis */}
              <Card className="bg-black/20 backdrop-blur-sm border-white/10">
                <CardHeader>
                  <CardTitle className="text-white flex items-center gap-2">
                    <Brain className="w-5 h-5" />
                    AI Analysis & Recommendations
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-3">
                    <div className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg">
                      <h5 className="text-blue-400 font-medium mb-2">Session Overview</h5>
                      <p className="text-blue-200 text-sm">
                        {sessionStats.aiSummary}
                      </p>
                    </div>
                    
                    <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
                      <h5 className="text-green-400 font-medium mb-2">Key Achievements</h5>
                      <ul className="text-green-200 text-sm space-y-1">
                        {sessionStats.achievements.map((achievement, index) => (
                          <li key={index} className="flex items-start gap-2">
                            <CheckCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                            {achievement}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="p-4 bg-purple-500/10 border border-purple-500/20 rounded-lg">
                      <h5 className="text-purple-400 font-medium mb-2">Recommendations</h5>
                      <ul className="text-purple-200 text-sm space-y-1">
                        {sessionStats.recommendations.map((rec, index) => (
                          <li key={index} className="flex items-start gap-2">
                            <Star className="w-4 h-4 mt-0.5 flex-shrink-0" />
                            {rec}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Feedback Form */}
            <div className="space-y-6">
              <Card className="bg-black/20 backdrop-blur-sm border-white/10">
                <CardHeader>
                  <CardTitle className="text-white">Session Feedback</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Rating Questions */}
                  <div className="space-y-4">
                    <div>
                      <Label className="text-white mb-2 block">Overall Session Rating</Label>
                      <RadioGroup
                        value={feedback.sessionRating?.toString()}
                        onValueChange={(value) => setFeedback({...feedback, sessionRating: parseInt(value)})}
                      >
                        {[1, 2, 3, 4, 5].map((rating) => (
                          <div key={rating} className="flex items-center space-x-2">
                            <RadioGroupItem value={rating.toString()} id={`session-${rating}`} />
                            <Label htmlFor={`session-${rating}`} className="text-blue-200 flex items-center gap-1">
                              {Array.from({ length: rating }, (_, i) => (
                                <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                              ))}
                              <span className="ml-2">{rating === 1 ? 'Poor' : rating === 2 ? 'Fair' : rating === 3 ? 'Good' : rating === 4 ? 'Very Good' : 'Excellent'}</span>
                            </Label>
                          </div>
                        ))}
                      </RadioGroup>
                    </div>

                    <div>
                      <Label className="text-white mb-2 block">How helpful was the AI?</Label>
                      <RadioGroup
                        value={feedback.helpfulness?.toString()}
                        onValueChange={(value) => setFeedback({...feedback, helpfulness: parseInt(value)})}
                      >
                        {[1, 2, 3, 4, 5].map((rating) => (
                          <div key={rating} className="flex items-center space-x-2">
                            <RadioGroupItem value={rating.toString()} id={`help-${rating}`} />
                            <Label htmlFor={`help-${rating}`} className="text-blue-200">
                              {rating === 1 ? 'Not helpful' : rating === 2 ? 'Slightly helpful' : rating === 3 ? 'Moderately helpful' : rating === 4 ? 'Very helpful' : 'Extremely helpful'}
                            </Label>
                          </div>
                        ))}
                      </RadioGroup>
                    </div>

                    <div>
                      <Label className="text-white mb-2 block">AI Empathy Level</Label>
                      <RadioGroup
                        value={feedback.aiEmpathy?.toString()}
                        onValueChange={(value) => setFeedback({...feedback, aiEmpathy: parseInt(value)})}
                      >
                        {[1, 2, 3, 4, 5].map((rating) => (
                          <div key={rating} className="flex items-center space-x-2">
                            <RadioGroupItem value={rating.toString()} id={`empathy-${rating}`} />
                            <Label htmlFor={`empathy-${rating}`} className="text-blue-200">
                              {rating === 1 ? 'Not empathetic' : rating === 2 ? 'Slightly empathetic' : rating === 3 ? 'Moderately empathetic' : rating === 4 ? 'Very empathetic' : 'Extremely empathetic'}
                            </Label>
                          </div>
                        ))}
                      </RadioGroup>
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="comments" className="text-white mb-2 block">Additional Comments</Label>
                    <Textarea
                      id="comments"
                      placeholder="Share your thoughts about the session..."
                      value={feedback.comments}
                      onChange={(e) => setFeedback({...feedback, comments: e.target.value})}
                      className="bg-white/10 border-white/20 text-white placeholder:text-white/50"
                    />
                  </div>

                  <div className="flex items-center space-x-2">
                    <input
                      type="checkbox"
                      id="recommend"
                      checked={feedback.wouldRecommend}
                      onChange={(e) => setFeedback({...feedback, wouldRecommend: e.target.checked})}
                      className="rounded"
                    />
                    <Label htmlFor="recommend" className="text-blue-200">
                      I would recommend MAITRI to fellow astronauts
                    </Label>
                  </div>
                </CardContent>
              </Card>

              {/* Actions */}
              <div className="space-y-3">
                <Button
                  onClick={handleSubmitFeedback}
                  className="w-full bg-blue-600 hover:bg-blue-700 text-white"
                >
                  <CheckCircle className="w-4 h-4 mr-2" />
                  Submit Feedback
                </Button>
                
                <Button
                  variant="outline"
                  onClick={onNewSession}
                  className="w-full bg-white/10 border-white/20 text-white hover:bg-white/20"
                >
                  <RefreshCw className="w-4 h-4 mr-2" />
                  New Session
                </Button>
                
                <Button
                  variant="outline"
                  className="w-full bg-white/10 border-white/20 text-white hover:bg-white/20"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download Report
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function analyzeSession(messages: ChatMessage[], emotions: EmotionData[], assessment: MentalHealthAssessment) {
  const sessionStart = messages[0]?.timestamp || new Date();
  const sessionEnd = messages[messages.length - 1]?.timestamp || new Date();
  const duration = Math.floor((sessionEnd.getTime() - sessionStart.getTime()) / 1000 / 60);
  
  const userMessages = messages.filter(m => !m.isBot);
  const emotionsWithMood = emotions.filter(e => e.overall);
  
  const avgMood = emotions.length > 0 
    ? Math.round(emotions.reduce((sum, e) => sum + e.facial.happiness, 0) / emotions.length)
    : 50;
    
  const initialStress = assessment.stress;
  const finalStress = emotions.length > 0 ? emotions[emotions.length - 1].voice.stress : initialStress;
  const stressReduction = Math.max(0, Math.round(initialStress - finalStress));
  
  const moodImprovement = emotions.length > 1 
    ? Math.max(0, emotions[emotions.length - 1].facial.happiness - emotions[0].facial.happiness)
    : 0;

  // Generate AI summary
  let aiSummary = "";
  if (avgMood > 70) {
    aiSummary = "You maintained a positive mood throughout our conversation. Your openness to share and engage shows great emotional awareness and resilience.";
  } else if (avgMood > 40) {
    aiSummary = "You showed emotional stability during our session. There were moments of both challenge and growth, which is completely normal for your situation.";
  } else {
    aiSummary = "You were brave to engage in this session while dealing with difficult emotions. Your willingness to seek support shows strength and self-awareness.";
  }

  // Generate achievements
  const achievements = [];
  if (moodImprovement > 10) achievements.push("Improved mood during the session");
  if (stressReduction > 15) achievements.push("Successfully reduced stress levels");
  if (userMessages.length > 5) achievements.push("Engaged actively in conversation");
  if (duration > 10) achievements.push("Invested meaningful time in self-care");
  if (achievements.length === 0) achievements.push("Took time for mental health check-in");

  // Generate recommendations
  const recommendations = [];
  if (finalStress > 60) {
    recommendations.push("Consider a short breathing exercise before your next task");
    recommendations.push("Schedule regular check-ins with ground crew");
  }
  if (avgMood < 50) {
    recommendations.push("Try to connect with a crewmate or family member today");
    recommendations.push("Consider engaging in a favorite hobby or activity");
  }
  if (assessment.sleepQuality < 60) {
    recommendations.push("Focus on sleep hygiene for better rest");
  }
  if (recommendations.length === 0) {
    recommendations.push("Continue regular mental health check-ins");
    recommendations.push("Keep up the great work on self-awareness");
  }

  return {
    duration,
    messageCount: messages.length,
    avgMood,
    stressReduction,
    moodImprovement: Math.round(moodImprovement),
    aiSummary,
    achievements,
    recommendations
  };
}