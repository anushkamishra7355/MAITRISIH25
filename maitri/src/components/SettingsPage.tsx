import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Switch } from './ui/switch';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Separator } from './ui/separator';
import { Badge } from './ui/badge';
import { 
  Settings, 
  Bell, 
  Shield, 
  Palette, 
  Mic, 
  Camera, 
  Moon, 
  Wifi,
  Download,
  Upload,
  AlertTriangle,
  Save
} from 'lucide-react';
import { useAuth } from '../hooks/useAuth';

export function SettingsPage() {
  const { user } = useAuth();
  const [settings, setSettings] = useState({
    notifications: {
      emotionAlerts: true,
      stressThreshold: true,
      sleepReminders: true,
      medicationReminders: false,
      emergencyOnly: false
    },
    privacy: {
      dataSharing: false,
      anonymousMetrics: true,
      audioRecording: true,
      videoAnalysis: true,
      groundCrewAccess: true
    },
    appearance: {
      theme: 'dark',
      language: 'english',
      fontSize: 'medium',
      accessibility: false
    },
    ai: {
      responseStyle: 'empathetic',
      interventionLevel: 'medium',
      learningMode: true,
      offlineMode: true
    }
  });

  const updateSetting = (category: string, setting: string, value: any) => {
    setSettings(prev => ({
      ...prev,
      [category]: {
        ...prev[category as keyof typeof prev],
        [setting]: value
      }
    }));
  };

  const handleSave = () => {
    // Save settings logic here
    console.log('Settings saved:', settings);
  };

  return (
    <div className="flex-1 p-6 space-y-6 overflow-auto">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Settings</h1>
          <p className="text-muted-foreground">
            Configure your AstroCare AI experience
          </p>
        </div>
        <Button onClick={handleSave} className="flex items-center gap-2">
          <Save className="w-4 h-4" />
          Save Changes
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Notifications */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Bell className="w-5 h-5" />
              Notifications
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label>Emotion Alerts</Label>
                <p className="text-sm text-muted-foreground">Get notified when negative emotions are detected</p>
              </div>
              <Switch
                checked={settings.notifications.emotionAlerts}
                onCheckedChange={(checked) => updateSetting('notifications', 'emotionAlerts', checked)}
              />
            </div>
            
            <div className="flex items-center justify-between">
              <div>
                <Label>Stress Threshold Alerts</Label>
                <p className="text-sm text-muted-foreground">Alert when stress levels exceed safe limits</p>
              </div>
              <Switch
                checked={settings.notifications.stressThreshold}
                onCheckedChange={(checked) => updateSetting('notifications', 'stressThreshold', checked)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <Label>Sleep Reminders</Label>
                <p className="text-sm text-muted-foreground">Reminders for healthy sleep schedule</p>
              </div>
              <Switch
                checked={settings.notifications.sleepReminders}
                onCheckedChange={(checked) => updateSetting('notifications', 'sleepReminders', checked)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <Label>Emergency Only Mode</Label>
                <p className="text-sm text-muted-foreground">Only critical alerts will be shown</p>
              </div>
              <Switch
                checked={settings.notifications.emergencyOnly}
                onCheckedChange={(checked) => updateSetting('notifications', 'emergencyOnly', checked)}
              />
            </div>
          </CardContent>
        </Card>

        {/* Privacy & Security */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="w-5 h-5" />
              Privacy & Security
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <Label>Audio Recording</Label>
                <p className="text-sm text-muted-foreground">Allow voice emotion analysis</p>
              </div>
              <Switch
                checked={settings.privacy.audioRecording}
                onCheckedChange={(checked) => updateSetting('privacy', 'audioRecording', checked)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <Label>Video Analysis</Label>
                <p className="text-sm text-muted-foreground">Enable facial emotion recognition</p>
              </div>
              <Switch
                checked={settings.privacy.videoAnalysis}
                onCheckedChange={(checked) => updateSetting('privacy', 'videoAnalysis', checked)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <Label>Ground Crew Access</Label>
                <p className="text-sm text-muted-foreground">Allow mission control to view health data</p>
              </div>
              <Switch
                checked={settings.privacy.groundCrewAccess}
                onCheckedChange={(checked) => updateSetting('privacy', 'groundCrewAccess', checked)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <Label>Anonymous Metrics</Label>
                <p className="text-sm text-muted-foreground">Share anonymized data for research</p>
              </div>
              <Switch
                checked={settings.privacy.anonymousMetrics}
                onCheckedChange={(checked) => updateSetting('privacy', 'anonymousMetrics', checked)}
              />
            </div>
          </CardContent>
        </Card>

        {/* Appearance */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Palette className="w-5 h-5" />
              Appearance
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Theme</Label>
              <Select
                value={settings.appearance.theme}
                onValueChange={(value) => updateSetting('appearance', 'theme', value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="dark">Dark (Space Optimized)</SelectItem>
                  <SelectItem value="light">Light</SelectItem>
                  <SelectItem value="auto">Auto</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Language</Label>
              <Select
                value={settings.appearance.language}
                onValueChange={(value) => updateSetting('appearance', 'language', value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="english">English</SelectItem>
                  <SelectItem value="spanish">Spanish</SelectItem>
                  <SelectItem value="french">French</SelectItem>
                  <SelectItem value="german">German</SelectItem>
                  <SelectItem value="russian">Russian</SelectItem>
                  <SelectItem value="japanese">Japanese</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Font Size</Label>
              <Select
                value={settings.appearance.fontSize}
                onValueChange={(value) => updateSetting('appearance', 'fontSize', value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="small">Small</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="large">Large</SelectItem>
                  <SelectItem value="xl">Extra Large</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <Label>High Contrast Mode</Label>
                <p className="text-sm text-muted-foreground">Better visibility in bright conditions</p>
              </div>
              <Switch
                checked={settings.appearance.accessibility}
                onCheckedChange={(checked) => updateSetting('appearance', 'accessibility', checked)}
              />
            </div>
          </CardContent>
        </Card>

        {/* AI Behavior */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Settings className="w-5 h-5" />
              AI Behavior
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Response Style</Label>
              <Select
                value={settings.ai.responseStyle}
                onValueChange={(value) => updateSetting('ai', 'responseStyle', value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="empathetic">Empathetic & Supportive</SelectItem>
                  <SelectItem value="professional">Professional & Clinical</SelectItem>
                  <SelectItem value="casual">Casual & Friendly</SelectItem>
                  <SelectItem value="minimal">Minimal & Direct</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Intervention Level</Label>
              <Select
                value={settings.ai.interventionLevel}
                onValueChange={(value) => updateSetting('ai', 'interventionLevel', value)}
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="low">Low - Observe Only</SelectItem>
                  <SelectItem value="medium">Medium - Gentle Suggestions</SelectItem>
                  <SelectItem value="high">High - Active Interventions</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div className="flex items-center justify-between">
              <div>
                <Label>Learning Mode</Label>
                <p className="text-sm text-muted-foreground">AI learns from your preferences</p>
              </div>
              <Switch
                checked={settings.ai.learningMode}
                onCheckedChange={(checked) => updateSetting('ai', 'learningMode', checked)}
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <Label>Offline Mode</Label>
                <p className="text-sm text-muted-foreground">
                  Enable full offline functionality
                  <Badge variant="outline" className="ml-2 text-green-500 border-green-500">
                    Active
                  </Badge>
                </p>
              </div>
              <Switch
                checked={settings.ai.offlineMode}
                onCheckedChange={(checked) => updateSetting('ai', 'offlineMode', checked)}
              />
            </div>
          </CardContent>
        </Card>

        {/* System Status */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Wifi className="w-5 h-5" />
              System Status
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span>Connection Status</span>
              <Badge className="bg-red-500 text-white">Offline</Badge>
            </div>
            
            <div className="flex items-center justify-between">
              <span>AI Model Status</span>
              <Badge className="bg-green-500 text-white">Loaded</Badge>
            </div>
            
            <div className="flex items-center justify-between">
              <span>Last Sync</span>
              <span className="text-sm text-muted-foreground">3 days ago</span>
            </div>

            <div className="flex items-center justify-between">
              <span>Storage Used</span>
              <span className="text-sm">2.3 GB / 8 GB</span>
            </div>

            <Separator />

            <div className="space-y-2">
              <Button variant="outline" className="w-full flex items-center gap-2">
                <Download className="w-4 h-4" />
                Export Health Data
              </Button>
              <Button variant="outline" className="w-full flex items-center gap-2">
                <Upload className="w-4 h-4" />
                Import Configuration
              </Button>
            </div>

            <div className="p-3 bg-orange-500/10 border border-orange-500/20 rounded-lg">
              <div className="flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-orange-500 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-orange-500">Sync Pending</p>
                  <p className="text-xs text-muted-foreground">
                    Data will sync when connection is restored
                  </p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Profile Settings */}
        <Card>
          <CardHeader>
            <CardTitle>Profile Information</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="name">Full Name</Label>
              <Input
                id="name"
                defaultValue={user?.name}
                placeholder="Commander Sarah Chen"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="astronautId">Astronaut ID</Label>
              <Input
                id="astronautId"
                defaultValue={user?.astronautId}
                placeholder="AST-001"
                disabled
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="mission">Current Mission</Label>
              <Input
                id="mission"
                defaultValue={user?.mission}
                placeholder="Artemis Base Alpha"
                disabled
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                defaultValue={user?.email}
                placeholder="astronaut@mission.space"
              />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}