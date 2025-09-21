import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { 
  Heart, 
  Brain, 
  Star, 
  MessageCircle, 
  Calendar,
  Target,
  Zap,
  Shield,
  Sunrise,
  Moon
} from 'lucide-react';
import { EmotionData } from '../types';

interface PsychologicalCompanionProps {
  currentEmotion: EmotionData;
  isActive: boolean;
}

interface MotivationalReminder {
  id: string;
  type: 'daily' | 'achievement' | 'wellness' | 'mission' | 'personal';
  message: string;
  icon: string;
  priority: 'low' | 'medium' | 'high';
  timestamp: Date;
}

export function PsychologicalCompanion({ currentEmotion, isActive }: PsychologicalCompanionProps) {
  const [reminders, setReminders] = useState<MotivationalReminder[]>([]);
  const [dailyCheckIn, setDailyCheckIn] = useState(false);
  const [companionMood, setCompanionMood] = useState<'supportive' | 'celebratory' | 'concerned' | 'neutral'>('neutral');

  // Generate motivational reminders based on emotion and context
  useEffect(() => {
    if (!isActive) return;

    const generateReminders = () => {
      const newReminders: MotivationalReminder[] = [];

      // Daily wellness reminder
      if (!dailyCheckIn) {
        newReminders.push({
          id: 'daily-wellness',
          type: 'daily',
          message: "Good morning! How are you feeling today? Remember, taking care of your mental health is just as important as your physical health.",
          icon: '🌅',
          priority: 'medium',
          timestamp: new Date()
        });
      }

      // Emotion-based reminders
      if (currentEmotion.overall === 'positive') {
        newReminders.push({
          id: 'positive-celebration',
          type: 'achievement',
          message: "I can sense the positive energy in your mood! You're doing amazing work maintaining your wellbeing in space.",
          icon: '🌟',
          priority: 'high',
          timestamp: new Date()
        });
      } else if (currentEmotion.overall === 'negative') {
        newReminders.push({
          id: 'support-reminder',
          type: 'wellness',
          message: "I notice you might be having a challenging day. Remember, it's completely normal to have ups and downs, even in space. I'm here to support you.",
          icon: '🤗',
          priority: 'high',
          timestamp: new Date()
        });
      } else if (currentEmotion.overall === 'critical') {
        newReminders.push({
          id: 'crisis-support',
          type: 'wellness',
          message: "I'm concerned about your wellbeing. Your safety and mental health are my top priority. Please don't hesitate to use emergency contacts if needed.",
          icon: '🚨',
          priority: 'high',
          timestamp: new Date()
        });
      }

      // Mission-focused reminders
      if (currentEmotion.voice.stress > 60) {
        newReminders.push({
          id: 'stress-management',
          type: 'mission',
          message: "I see your stress levels are elevated. Remember, managing stress is crucial for mission success. Would you like to try a breathing exercise?",
          icon: '🧘',
          priority: 'medium',
          timestamp: new Date()
        });
      }

      // Achievement reminders
      if (currentEmotion.facial.happiness > 70) {
        newReminders.push({
          id: 'achievement-celebration',
          type: 'achievement',
          message: "Your happiness is radiating! You're not just surviving in space - you're thriving. That's an incredible achievement!",
          icon: '🎉',
          priority: 'medium',
          timestamp: new Date()
        });
      }

      setReminders(prev => [...prev, ...newReminders].slice(-5)); // Keep last 5 reminders
    };

    const interval = setInterval(generateReminders, 30000); // Check every 30 seconds
    generateReminders(); // Initial generation

    return () => clearInterval(interval);
  }, [currentEmotion, isActive, dailyCheckIn]);

  // Update companion mood based on user emotion
  useEffect(() => {
    if (currentEmotion.overall === 'critical') {
      setCompanionMood('concerned');
    } else if (currentEmotion.overall === 'positive') {
      setCompanionMood('celebratory');
    } else if (currentEmotion.overall === 'negative') {
      setCompanionMood('supportive');
    } else {
      setCompanionMood('neutral');
    }
  }, [currentEmotion]);

  const getCompanionMoodColor = (mood: string) => {
    switch (mood) {
      case 'supportive': return 'text-blue-500';
      case 'celebratory': return 'text-green-500';
      case 'concerned': return 'text-orange-500';
      case 'neutral': return 'text-gray-500';
      default: return 'text-gray-500';
    }
  };

  const getCompanionMoodIcon = (mood: string) => {
    switch (mood) {
      case 'supportive': return '🤗';
      case 'celebratory': return '🎉';
      case 'concerned': return '😟';
      case 'neutral': return '😊';
      default: return '🤖';
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  const dismissReminder = (id: string) => {
    setReminders(prev => prev.filter(r => r.id !== id));
  };

  const markDailyCheckIn = () => {
    setDailyCheckIn(true);
    setReminders(prev => prev.filter(r => r.id !== 'daily-wellness'));
  };

  return (
    <div className="space-y-4">
      {/* Companion Status */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Heart className="w-5 h-5 text-pink-500" />
            Maitri's Companion Status
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center gap-4">
            <div className="text-4xl">{getCompanionMoodIcon(companionMood)}</div>
            <div>
              <div className={`font-semibold ${getCompanionMoodColor(companionMood)}`}>
                {companionMood.charAt(0).toUpperCase() + companionMood.slice(1)} Mode
              </div>
              <div className="text-sm text-muted-foreground">
                {companionMood === 'supportive' && "I'm here to support you through any challenges."}
                {companionMood === 'celebratory' && "I'm celebrating your positive energy and achievements!"}
                {companionMood === 'concerned' && "I'm concerned about your wellbeing and ready to help."}
                {companionMood === 'neutral' && "I'm here and ready to listen whenever you need me."}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Motivational Reminders */}
      {reminders.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Star className="w-5 h-5 text-yellow-500" />
              Motivational Reminders
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            {reminders.map((reminder) => (
              <div
                key={reminder.id}
                className="flex items-start gap-3 p-3 bg-slate-50 dark:bg-slate-800 rounded-lg"
              >
                <div className="text-2xl">{reminder.icon}</div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="font-medium text-sm">{reminder.message}</span>
                    <div className={`w-2 h-2 rounded-full ${getPriorityColor(reminder.priority)}`} />
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {reminder.timestamp.toLocaleTimeString()}
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => dismissReminder(reminder.id)}
                  className="text-muted-foreground hover:text-foreground"
                >
                  ×
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>
      )}

      {/* Daily Check-in */}
      {!dailyCheckIn && (
        <Card className="border-blue-200 bg-blue-50 dark:bg-blue-900/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="text-2xl">🌅</div>
              <div className="flex-1">
                <div className="font-medium text-blue-900 dark:text-blue-100">
                  Daily Wellness Check-in
                </div>
                <div className="text-sm text-blue-700 dark:text-blue-300">
                  How are you feeling today? A quick check-in helps me provide better support.
                </div>
              </div>
              <Button
                size="sm"
                onClick={markDailyCheckIn}
                className="bg-blue-600 hover:bg-blue-700 text-white"
              >
                Check-in
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Wellness Tips */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Brain className="w-5 h-5 text-purple-500" />
            Wellness Tips
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="flex items-center gap-3 p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
              <Sunrise className="w-5 h-5 text-green-500" />
              <div>
                <div className="font-medium text-sm">Morning Routine</div>
                <div className="text-xs text-muted-foreground">Start your day with intention</div>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
              <Moon className="w-5 h-5 text-blue-500" />
              <div>
                <div className="font-medium text-sm">Sleep Quality</div>
                <div className="text-xs text-muted-foreground">Maintain consistent sleep cycles</div>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
              <Target className="w-5 h-5 text-purple-500" />
              <div>
                <div className="font-medium text-sm">Focus Time</div>
                <div className="text-xs text-muted-foreground">Dedicate time for deep work</div>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
              <Zap className="w-5 h-5 text-orange-500" />
              <div>
                <div className="font-medium text-sm">Energy Management</div>
                <div className="text-xs text-muted-foreground">Balance work and rest periods</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Mission Support */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-indigo-500" />
            Mission Support
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-3 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg">
              <MessageCircle className="w-5 h-5 text-indigo-500" />
              <div>
                <div className="font-medium text-sm">Always Available</div>
                <div className="text-xs text-muted-foreground">I'm here 24/7 for your mental health needs</div>
              </div>
            </div>
            <div className="flex items-center gap-3 p-3 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg">
              <Calendar className="w-5 h-5 text-indigo-500" />
              <div>
                <div className="font-medium text-sm">Progress Tracking</div>
                <div className="text-xs text-muted-foreground">Your wellbeing journey is being monitored</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
