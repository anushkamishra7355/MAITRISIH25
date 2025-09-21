import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { Alert, AlertDescription } from './ui/alert';
import { 
  X, 
  Phone, 
  MessageCircle, 
  AlertTriangle, 
  Send, 
  Clock, 
  User, 
  Shield,
  Heart,
  Brain
} from 'lucide-react';

interface EmergencyContactProps {
  onClose: () => void;
}

type EmergencyType = 'medical' | 'psychological' | 'technical' | 'general';
type Priority = 'low' | 'medium' | 'high' | 'critical';

export function EmergencyContact({ onClose }: EmergencyContactProps) {
  const [selectedType, setSelectedType] = useState<EmergencyType>('general');
  const [priority, setPriority] = useState<Priority>('medium');
  const [message, setMessage] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [sent, setSent] = useState(false);

  const emergencyTypes = {
    medical: {
      name: 'Medical Emergency',
      description: 'Physical health concerns or medical issues',
      icon: Heart,
      color: 'text-red-500',
      bgColor: 'bg-red-500/10',
      borderColor: 'border-red-500/20'
    },
    psychological: {
      name: 'Psychological Support',
      description: 'Mental health crisis or emotional distress',
      icon: Brain,
      color: 'text-orange-500',
      bgColor: 'bg-orange-500/10',
      borderColor: 'border-orange-500/20'
    },
    technical: {
      name: 'Technical Issue',
      description: 'Equipment malfunction or system problems',
      icon: Shield,
      color: 'text-blue-500',
      bgColor: 'bg-blue-500/10',
      borderColor: 'border-blue-500/20'
    },
    general: {
      name: 'General Emergency',
      description: 'Other urgent matters requiring immediate attention',
      icon: AlertTriangle,
      color: 'text-yellow-500',
      bgColor: 'bg-yellow-500/10',
      borderColor: 'border-yellow-500/20'
    }
  };

  const priorityLevels = {
    low: { name: 'Low', color: 'text-green-500', bgColor: 'bg-green-500/10' },
    medium: { name: 'Medium', color: 'text-yellow-500', bgColor: 'bg-yellow-500/10' },
    high: { name: 'High', color: 'text-orange-500', bgColor: 'bg-orange-500/10' },
    critical: { name: 'Critical', color: 'text-red-500', bgColor: 'bg-red-500/10' }
  };

  const handleSend = async () => {
    if (!message.trim()) return;

    setIsSending(true);
    
    // Simulate sending emergency message
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    setIsSending(false);
    setSent(true);
    
    // Auto-close after 3 seconds
    setTimeout(() => {
      onClose();
    }, 3000);
  };

  const currentType = emergencyTypes[selectedType];
  const currentPriority = priorityLevels[priority];
  const Icon = currentType.icon;

  if (sent) {
    return (
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
        <Card className="w-full max-w-md bg-black/20 backdrop-blur-sm border-white/10 soft-glow">
          <CardContent className="p-6 text-center">
            <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Send className="w-8 h-8 text-green-400" />
            </div>
            <h3 className="text-xl font-semibold text-white mb-2">Emergency Alert Sent</h3>
            <p className="text-blue-200 text-sm mb-4">
              Your emergency message has been transmitted to ground control. 
              A response team will contact you shortly.
            </p>
            <div className="bg-green-500/10 border border-green-500/20 rounded-lg p-3">
              <p className="text-green-300 text-xs">
                <strong>Status:</strong> Message received and acknowledged by Mission Control
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-2 sm:p-4 z-50">
      <Card className="w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-black/20 backdrop-blur-sm border-white/10 soft-glow modal-mobile">
        <CardHeader className="text-center relative">
          <Button
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="absolute top-2 right-2 text-white hover:bg-white/10"
          >
            <X className="w-4 h-4" />
          </Button>
          <CardTitle className="text-white flex items-center justify-center gap-2">
            <AlertTriangle className="w-5 h-5 text-red-400" />
            Emergency Contact
          </CardTitle>
          <p className="text-blue-200 text-sm">
            Contact ground control for immediate assistance
          </p>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Emergency Type Selection */}
          <div>
            <h4 className="text-white font-medium mb-3">Emergency Type</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {Object.entries(emergencyTypes).map(([type, config]) => {
                const TypeIcon = config.icon;
                return (
                  <Button
                    key={type}
                    variant={selectedType === type ? "default" : "outline"}
                    className={`h-auto p-3 flex items-center gap-2 ${
                      selectedType === type 
                        ? 'bg-blue-600 hover:bg-blue-700' 
                        : 'bg-white/10 border-white/20 text-white hover:bg-white/20'
                    }`}
                    onClick={() => setSelectedType(type as EmergencyType)}
                  >
                    <TypeIcon className={`w-4 h-4 ${config.color}`} />
                    <div className="text-left">
                      <div className="font-medium text-sm">{config.name}</div>
                      <div className="text-xs opacity-80">{config.description}</div>
                    </div>
                  </Button>
                );
              })}
            </div>
          </div>

          {/* Priority Selection */}
          <div>
            <h4 className="text-white font-medium mb-3">Priority Level</h4>
            <div className="flex gap-2">
              {Object.entries(priorityLevels).map(([level, config]) => (
                <Button
                  key={level}
                  variant={priority === level ? "default" : "outline"}
                  size="sm"
                  className={`${
                    priority === level 
                      ? 'bg-blue-600 hover:bg-blue-700' 
                      : 'bg-white/10 border-white/20 text-white hover:bg-white/20'
                  }`}
                  onClick={() => setPriority(level as Priority)}
                >
                  {config.name}
                </Button>
              ))}
            </div>
          </div>

          {/* Current Selection Display */}
          <div className={`p-4 rounded-lg border ${currentType.bgColor} ${currentType.borderColor}`}>
            <div className="flex items-center gap-3 mb-2">
              <Icon className={`w-5 h-5 ${currentType.color}`} />
              <div>
                <h5 className="text-white font-medium">{currentType.name}</h5>
                <p className="text-blue-200 text-sm">{currentType.description}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Badge className={`${currentPriority.bgColor} ${currentPriority.color} border-0`}>
                {currentPriority.name} Priority
              </Badge>
              <div className="flex items-center gap-1 text-blue-200 text-sm">
                <Clock className="w-3 h-3" />
                <span>Response time: {priority === 'critical' ? '< 1 min' : priority === 'high' ? '< 5 min' : '< 15 min'}</span>
              </div>
            </div>
          </div>

          {/* Message Input */}
          <div>
            <h4 className="text-white font-medium mb-3">Emergency Message</h4>
            <Textarea
              placeholder="Describe the emergency situation in detail. Include location, symptoms, or specific issues..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="bg-white/10 border-white/20 text-white placeholder:text-blue-200 focus:border-blue-400"
              rows={4}
            />
            <p className="text-blue-200 text-xs mt-2">
              Be as specific as possible to help ground control provide appropriate assistance.
            </p>
          </div>

          {/* Critical Alert Warning */}
          {priority === 'critical' && (
            <Alert className="border-red-500/50 bg-red-500/10">
              <AlertTriangle className="w-4 h-4 text-red-400" />
              <AlertDescription className="text-red-200">
                <strong>Critical Priority:</strong> This alert will immediately notify the emergency response team. 
                Use only for life-threatening situations.
              </AlertDescription>
            </Alert>
          )}

          {/* Contact Information */}
          <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-4">
            <h5 className="text-white font-medium mb-2 flex items-center gap-2">
              <Phone className="w-4 h-4" />
              Direct Contact Channels
            </h5>
            <div className="space-y-2 text-sm text-blue-200">
              <div className="flex justify-between">
                <span>Mission Control:</span>
                <span className="font-mono">+1-555-MAITRI</span>
              </div>
              <div className="flex justify-between">
                <span>Emergency Line:</span>
                <span className="font-mono">+1-555-EMERGENCY</span>
              </div>
              <div className="flex justify-between">
                <span>Medical Team:</span>
                <span className="font-mono">+1-555-MEDICAL</span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex justify-center gap-3">
            <Button
              onClick={handleSend}
              disabled={!message.trim() || isSending}
              className="bg-red-600 hover:bg-red-700 text-white disabled:opacity-50"
            >
              {isSending ? (
                <>
                  <div className="w-4 h-4 mr-2 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4 mr-2" />
                  Send Emergency Alert
                </>
              )}
            </Button>
          </div>

          {/* Safety Information */}
          <div className="bg-amber-500/10 border border-amber-500/20 rounded-lg p-3">
            <p className="text-amber-300 text-xs">
              <strong>Safety Note:</strong> This emergency contact system is monitored 24/7 by Mission Control. 
              All communications are logged and recorded for safety and training purposes.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
