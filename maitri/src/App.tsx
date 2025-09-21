import { useState, useEffect } from 'react';
import { useAuth, AuthProvider } from './hooks/useAuth';
import { LoginPage } from './components/LoginPage';
import { MentalHealthAssessment } from './components/MentalHealthAssessment';
import { ChatSession } from './components/ChatSession';
import { SessionSummary } from './components/SessionSummary';
import { Navigation } from './components/Navigation';
import { HealthDashboard } from './components/HealthDashboard';
import { ComprehensiveHealthDashboard } from './components/ComprehensiveHealthDashboard';
import { SettingsPage } from './components/SettingsPage';
import { ErrorBoundary } from './components/ErrorBoundary';
import { MentalHealthAssessment as AssessmentType, ChatMessage, EmotionData, UserFeedback } from './types/session';
import { MessageCircle, Home, BarChart3, Settings } from 'lucide-react';
import { Button } from './components/ui/button';

type AppFlow = 'assessment' | 'chat' | 'summary' | 'dashboard';
type AppPage = 'flow' | 'dashboard' | 'settings';

function AppContent() {
  // Use try-catch for useAuth to handle potential context issues
  let auth;
  try {
    auth = useAuth();
  } catch (error) {
    console.error('Auth context error:', error);
    return (
      <div className="h-screen w-full flex items-center justify-center bg-slate-900 text-white">
        <div className="text-center">
          <p className="text-lg mb-4">Authentication Error</p>
          <p className="text-sm text-gray-400">Please refresh the page</p>
          <button 
            onClick={() => window.location.reload()} 
            className="mt-4 px-4 py-2 bg-blue-600 rounded hover:bg-blue-700"
          >
            Refresh
          </button>
        </div>
      </div>
    );
  }

  if (!auth) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-slate-900 text-white">
        <div className="text-center">
          <p className="text-lg">Loading authentication...</p>
        </div>
      </div>
    );
  }
  
  const { user, loading, isOnline } = auth;
  const [currentPage, setCurrentPage] = useState<AppPage>('flow');
  const [currentFlow, setCurrentFlow] = useState<AppFlow>('assessment');
  const [isStorageRestricted, setIsStorageRestricted] = useState(false);
  const [sessionData, setSessionData] = useState<{
    assessment?: AssessmentType;
    messages?: ChatMessage[];
    emotions?: EmotionData[];
    feedback?: UserFeedback;
  }>({});

  // Apply dark theme for space environment
  useEffect(() => {
    try {
      document.documentElement.classList.add('dark');
    } catch (error) {
      console.warn('Failed to apply dark theme:', error);
    }
  }, []);

  // Check storage restrictions
  useEffect(() => {
    const checkStorageRestrictions = async () => {
      try {
        const storageModule = await import('./utils/offlineStorage');
        if (storageModule?.offlineStorage?.isStorageRestricted) {
          const restricted = storageModule.offlineStorage.isStorageRestricted();
          setIsStorageRestricted(restricted);
          
          if (restricted) {
            // Log once for debugging, but don't spam console
            console.info('Running in secure mode - using memory storage only');
          }
        }
      } catch (error) {
        // Silent handling - no need to warn about expected behavior
        setIsStorageRestricted(true);
      }
    };

    // Enhanced application environment detection
    const checkApplicationEnvironment = () => {
      try {
        // Check if running in Electron or similar application environment
        const isElectron = window.navigator.userAgent.includes('Electron');
        const isDesktopApp = window.location.protocol === 'file:' || 
                              window.location.hostname === 'localhost' ||
                              window.location.hostname === '127.0.0.1' ||
                              isElectron;
        
        if (isDesktopApp) {
          console.info('Running in desktop application environment');
          // Add application-specific optimizations
          document.documentElement.classList.add('desktop-app');
        }
      } catch (error) {
        console.warn('Environment detection failed:', error);
      }
    };
    
    checkStorageRestrictions();
    checkApplicationEnvironment();
  }, []);

  if (loading) {
    return (
      <div className="h-screen w-full flex items-center justify-center bg-slate-900 relative overflow-hidden">
        {/* Calming loading background */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        </div>
        
        <div className="flex items-center gap-3 relative z-10">
          <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg animate-pulse" />
          <div className="text-center">
            <span className="text-lg text-white">Loading Maitri...</span>
            {!isOnline && (
              <p className="text-sm text-gray-400 mt-1">
                ✨ Running in offline mode
              </p>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (!user) {
    return <LoginPage />;
  }

  // Handle assessment completion
  const handleAssessmentComplete = (assessment: AssessmentType) => {
    setSessionData(prev => ({ ...prev, assessment }));
    setCurrentFlow('chat');
  };

  // Handle chat session end
  const handleChatEnd = (messages: ChatMessage[], emotions: EmotionData[]) => {
    setSessionData(prev => ({ ...prev, messages, emotions }));
    setCurrentFlow('summary');
  };

  // Handle feedback completion
  const handleFeedbackComplete = (feedback: UserFeedback) => {
    setSessionData(prev => ({ ...prev, feedback }));
    // Save session data to offline storage
    saveSessionData({ ...sessionData, feedback });
  };

  // Handle new session start
  const handleNewSession = () => {
    setSessionData({});
    setCurrentFlow('assessment');
    setCurrentPage('flow'); // Ensure we're on the flow page
  };

  // Save session data
  const saveSessionData = async (completeSessionData: any) => {
    try {
      if (completeSessionData.assessment && completeSessionData.messages) {
        // Ensure all dates are properly serializable
        const session = {
          id: Date.now().toString(),
          startTime: new Date(completeSessionData.messages[0]?.timestamp || new Date()),
          endTime: new Date(),
          messages: completeSessionData.messages.map((msg: any) => ({
            ...msg,
            timestamp: new Date(msg.timestamp)
          })) || [],
          emotionAnalysis: {
            averageMood: 'neutral' as const,
            moodProgression: [],
            stressLevels: [],
            keyMoments: [],
            overallSummary: 'Session completed successfully'
          },
          initialAssessment: completeSessionData.assessment,
          feedback: completeSessionData.feedback
        };
        
        // If storage is restricted, the storage manager will handle it gracefully
        try {
          // Dynamic import for better error handling
          const storageModule = await import('./utils/offlineStorage');
          if (storageModule && storageModule.offlineStorage && typeof storageModule.offlineStorage.saveSession === 'function') {
            await storageModule.offlineStorage.saveSession(session);
            
            if (!isStorageRestricted) {
              console.info('Session saved successfully');
            }
          }
        } catch (storageError) {
          // Storage errors are now handled silently by the storage manager
          // This ensures a smooth user experience even in restricted environments
        }
      }
    } catch (error) {
      // Silent handling - errors are expected in secure environments
    }
  };

  // Render the flow pages
  const renderFlow = () => {
    try {
      switch (currentFlow) {
        case 'assessment':
          return <MentalHealthAssessment onComplete={handleAssessmentComplete} />;
        
        case 'chat':
          if (!sessionData.assessment) {
            setCurrentFlow('assessment');
            return null;
          }
          return (
            <ChatSession 
              assessment={sessionData.assessment}
              onEndSession={handleChatEnd}
            />
          );
        
        case 'summary':
          if (!sessionData.assessment || !sessionData.messages || !sessionData.emotions) {
            setCurrentFlow('assessment');
            return null;
          }
          return (
            <SessionSummary
              assessment={sessionData.assessment}
              messages={sessionData.messages}
              emotions={sessionData.emotions}
              onComplete={handleFeedbackComplete}
              onNewSession={handleNewSession}
            />
          );
        
        default:
          return <MentalHealthAssessment onComplete={handleAssessmentComplete} />;
      }
    } catch (error) {
      console.error('Error rendering flow:', error);
      return (
        <div className="h-screen w-full flex items-center justify-center bg-slate-900 text-white">
          <div className="text-center">
            <p className="text-lg mb-4">Something went wrong</p>
            <button 
              onClick={() => setCurrentFlow('assessment')} 
              className="px-4 py-2 bg-blue-600 rounded hover:bg-blue-700"
            >
              Restart
            </button>
          </div>
        </div>
      );
    }
  };

  // Render main app pages
  const renderMainPage = () => {
    try {
      switch (currentPage) {
        case 'flow':
          return renderFlow();
        case 'dashboard':
          return <ComprehensiveHealthDashboard />;
        case 'settings':
          return <SettingsPage />;
        default:
          return renderFlow();
      }
    } catch (error) {
      console.error('Error rendering main page:', error);
      return (
        <div className="h-screen w-full flex items-center justify-center bg-slate-900 text-white">
          <div className="text-center">
            <p className="text-lg mb-4">Page Error</p>
            <button 
              onClick={() => setCurrentPage('flow')} 
              className="px-4 py-2 bg-blue-600 rounded hover:bg-blue-700"
            >
              Go to Home
            </button>
          </div>
        </div>
      );
    }
  };

  // If we're in the flow and not at summary, show full screen
  if (currentPage === 'flow' && currentFlow !== 'summary') {
    return renderFlow();
  }

  // Otherwise show with navigation
  return (
    <div className="h-screen w-full flex bg-slate-900">
      {/* Mobile Navigation Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-40 bg-card border-b border-border p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
              <MessageCircle className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-semibold">Maitri</h1>
              <p className="text-sm text-muted-foreground">Mental Health Support</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Button
              variant={currentPage === 'flow' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setCurrentPage('flow')}
            >
              <Home className="w-4 h-4" />
            </Button>
            <Button
              variant={currentPage === 'dashboard' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setCurrentPage('dashboard')}
            >
              <BarChart3 className="w-4 h-4" />
            </Button>
            <Button
              variant={currentPage === 'settings' ? 'default' : 'outline'}
              size="sm"
              onClick={() => setCurrentPage('settings')}
            >
              <Settings className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Status Indicators */}
      <div className="fixed top-2 right-2 sm:top-4 sm:right-4 z-50 space-y-2">
        {/* Offline Status Indicator */}
        {!isOnline && (
          <div className="bg-orange-500/90 backdrop-blur-sm text-white px-3 py-2 rounded-lg shadow-lg border border-orange-400/50">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-orange-300 rounded-full animate-pulse"></div>
              <span className="text-sm">Offline Mode</span>
            </div>
          </div>
        )}
        
        {/* Storage Restricted Indicator */}
        {isStorageRestricted && (
          <div className="bg-amber-500/90 backdrop-blur-sm text-white px-3 py-2 rounded-lg shadow-lg border border-amber-400/50">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-amber-300 rounded-full animate-pulse"></div>
              <span className="text-sm">Memory Only</span>
            </div>
          </div>
        )}
      </div>
      
      <Navigation 
        currentPage={currentPage} 
        onPageChange={setCurrentPage} 
      />
      <div className="flex-1 pt-16 lg:pt-0">
        {renderMainPage()}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </ErrorBoundary>
  );
}