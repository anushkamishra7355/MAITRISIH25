import { useState, useEffect, useContext, createContext } from 'react';
import { SafeStorage } from '../utils/storage';

interface User {
  id: string;
  name: string;
  astronautId: string;
  mission: string;
  avatar?: string;
  role: 'astronaut' | 'ground_crew' | 'admin';
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  isOnline: boolean;
  login: (credentials: { username: string; password: string }) => Promise<boolean>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Demo users for offline functionality
const DEMO_USERS: User[] = [
  {
    id: 'demo-astronaut-1',
    name: 'Commander Sarah Chen',
    astronautId: 'AST-2024-001',
    mission: 'Artemis III Lunar Base Alpha',
    role: 'astronaut'
  },
  {
    id: 'demo-astronaut-2', 
    name: 'Mission Specialist Alex Rivera',
    astronautId: 'AST-2024-002',
    mission: 'ISS Extended Research Mission',
    role: 'astronaut'
  },
  {
    id: 'demo-astronaut-3',
    name: 'Dr. Maya Patel',
    astronautId: 'AST-2024-003', 
    mission: 'Mars Simulation Habitat',
    role: 'astronaut'
  }
];

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isOnline, setIsOnline] = useState(typeof navigator !== 'undefined' ? navigator.onLine : true);

  useEffect(() => {
    initializeAuth();
    initializeOfflineStorage();
    
    // Setup network status monitoring with error handling
    const setupNetworkMonitoring = () => {
      try {
        if (typeof window !== 'undefined') {
          const handleOnline = () => setIsOnline(true);
          const handleOffline = () => setIsOnline(false);
          
          window.addEventListener('online', handleOnline);
          window.addEventListener('offline', handleOffline);
          
          return () => {
            window.removeEventListener('online', handleOnline);
            window.removeEventListener('offline', handleOffline);
          };
        }
      } catch (error) {
        console.warn('Failed to setup network monitoring:', error);
      }
      return () => {};
    };

    const cleanup = setupNetworkMonitoring();
    return cleanup;
  }, []);

  const initializeAuth = async () => {
    try {
      // Try to get user from offline storage first
      try {
        const storageModule = await import('../utils/offlineStorage');
        if (storageModule && storageModule.offlineStorage && typeof storageModule.offlineStorage.getUser === 'function') {
          const savedUser = await storageModule.offlineStorage.getUser();
          if (savedUser) {
            setUser(savedUser);
            setLoading(false);
            return;
          }
        }
      } catch (storageError) {
        // Silent handling - storage restrictions are expected in secure environments
      }

      // Fallback to SafeStorage
      const userStr = SafeStorage.getItem('maitri_user');
      if (userStr) {
        try {
          const userData = JSON.parse(userStr);
          setUser(userData);
          // Try to save to offline storage as well
          try {
            const storageModule = await import('../utils/offlineStorage');
            if (storageModule && storageModule.offlineStorage && typeof storageModule.offlineStorage.saveUser === 'function') {
              await storageModule.offlineStorage.saveUser(userData);
            }
          } catch (offlineError) {
            // Silent handling
          }
        } catch (parseError) {
          SafeStorage.removeItem('maitri_user');
        }
      }
    } catch (error) {
      // Silent handling
    } finally {
      setLoading(false);
    }
  };

  const initializeOfflineStorage = async () => {
    try {
      const storageModule = await import('../utils/offlineStorage');
      if (storageModule && storageModule.offlineStorage && typeof storageModule.offlineStorage.init === 'function') {
        await storageModule.offlineStorage.init();
      }
    } catch (error) {
      // Silent handling - initialization errors are expected in secure environments
    }
  };

  const login = async (credentials: { username: string; password: string }): Promise<boolean> => {
    try {
      setLoading(true);

      // In offline mode or demo mode, use demo authentication
      if (!isOnline || credentials.username.startsWith('demo')) {
        const demoUser = DEMO_USERS.find(u => 
          u.astronautId.toLowerCase().includes(credentials.username.toLowerCase()) ||
          u.name.toLowerCase().includes(credentials.username.toLowerCase())
        ) || DEMO_USERS[0]; // Default to first demo user

        // Save to offline storage
        try {
          const storageModule = await import('../utils/offlineStorage');
          if (storageModule && storageModule.offlineStorage && typeof storageModule.offlineStorage.saveUser === 'function') {
            await storageModule.offlineStorage.saveUser(demoUser);
          }
        } catch (offlineError) {
          // Silent handling - storage restrictions are expected
        }
        
        SafeStorage.setItem('maitri_user', JSON.stringify(demoUser));
        setUser(demoUser);
        setLoading(false);
        return true;
      }

      // Online authentication would go here
      // For now, simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Mock successful authentication
      const authenticatedUser: User = {
        id: 'user-' + Date.now(),
        name: credentials.username,
        astronautId: 'AST-2024-' + Math.floor(Math.random() * 1000).toString().padStart(3, '0'),
        mission: 'Current Space Mission',
        role: 'astronaut'
      };

      // Save to offline storage
      try {
        const storageModule = await import('../utils/offlineStorage');
        if (storageModule && storageModule.offlineStorage && typeof storageModule.offlineStorage.saveUser === 'function') {
          await storageModule.offlineStorage.saveUser(authenticatedUser);
        }
      } catch (offlineError) {
        // Silent handling - storage restrictions are expected
      }
      
      SafeStorage.setItem('maitri_user', JSON.stringify(authenticatedUser));
      setUser(authenticatedUser);
      setLoading(false);
      return true;

    } catch (error) {
      console.error('Login failed:', error);
      setLoading(false);
      return false;
    }
  };

  const logout = async () => {
    try {
      setUser(null);
      SafeStorage.removeItem('maitri_user');
      // Don't clear offline storage completely, just the current user session
      try {
        const storageModule = await import('../utils/offlineStorage');
        if (storageModule && storageModule.offlineStorage && typeof storageModule.offlineStorage.saveUser === 'function') {
          await storageModule.offlineStorage.saveUser(null);
        }
      } catch (error) {
        // Silent handling - storage restrictions are expected
      }
    } catch (error) {
      console.warn('Logout cleanup failed:', error);
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, isOnline, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}