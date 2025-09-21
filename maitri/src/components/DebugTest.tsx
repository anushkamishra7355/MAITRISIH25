import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { MeditationGuide } from './MeditationGuide';
import { EmergencyContact } from './EmergencyContact';

export function DebugTest() {
  const [showMeditation, setShowMeditation] = useState(false);
  const [showEmergency, setShowEmergency] = useState(false);

  return (
    <div className="p-8 space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>Debug Test - Meditation & Emergency Buttons</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex gap-4">
            <Button 
              onClick={() => setShowMeditation(true)}
              className="bg-blue-600 hover:bg-blue-700"
            >
              Test Meditation Button
            </Button>
            <Button 
              onClick={() => setShowEmergency(true)}
              className="bg-red-600 hover:bg-red-700"
            >
              Test Emergency Button
            </Button>
          </div>
          
          <div className="text-sm text-muted-foreground">
            <p>If these buttons work, the meditation and emergency features are functional.</p>
            <p>Click the buttons above to test the modals.</p>
          </div>
        </CardContent>
      </Card>

      {/* Test Modals */}
      {showMeditation && (
        <MeditationGuide onClose={() => setShowMeditation(false)} />
      )}
      
      {showEmergency && (
        <EmergencyContact onClose={() => setShowEmergency(false)} />
      )}
    </div>
  );
}
