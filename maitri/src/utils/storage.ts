// Safe storage utility that falls back to memory when localStorage is unavailable
class SafeStorageClass {
  private memoryStorage: Map<string, string> = new Map();
  private isLocalStorageAvailable = false;
  private isSecurityRestricted = false;

  constructor() {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        const test = '__storage_test__';
        window.localStorage.setItem(test, test);
        window.localStorage.removeItem(test);
        this.isLocalStorageAvailable = true;
      }
    } catch (error) {
      this.isLocalStorageAvailable = false;
      // Check if it's a security error
      if (error instanceof Error && error.name === 'SecurityError') {
        this.isSecurityRestricted = true;
        // Silent handling - log once for debugging but don't spam console
        console.info('Running in secure mode - using memory storage only');
      }
    }
  }

  getItem(key: string): string | null {
    if (this.isLocalStorageAvailable && !this.isSecurityRestricted) {
      try {
        return window.localStorage.getItem(key);
      } catch (error) {
        if (error instanceof Error && error.name === 'SecurityError') {
          this.isSecurityRestricted = true;
          // Silent fallback - no console warnings for expected behavior
        }
        // Fallback to memory storage
      }
    }
    return this.memoryStorage.get(key) || null;
  }

  setItem(key: string, value: string): void {
    if (this.isLocalStorageAvailable && !this.isSecurityRestricted) {
      try {
        window.localStorage.setItem(key, value);
        return;
      } catch (error) {
        if (error instanceof Error && error.name === 'SecurityError') {
          this.isSecurityRestricted = true;
          // Silent fallback - no console warnings for expected behavior
        }
        // Fallback to memory storage
      }
    }
    this.memoryStorage.set(key, value);
  }

  removeItem(key: string): void {
    if (this.isLocalStorageAvailable && !this.isSecurityRestricted) {
      try {
        window.localStorage.removeItem(key);
        return;
      } catch (error) {
        if (error instanceof Error && error.name === 'SecurityError') {
          this.isSecurityRestricted = true;
          // Silent fallback - no console warnings for expected behavior
        }
        // Fallback to memory storage
      }
    }
    this.memoryStorage.delete(key);
  }

  isRestricted(): boolean {
    return this.isSecurityRestricted;
  }

  getStorageType(): 'localStorage' | 'memory' {
    return this.isLocalStorageAvailable && !this.isSecurityRestricted ? 'localStorage' : 'memory';
  }
}

export const SafeStorage = new SafeStorageClass();
export const safeStorage = SafeStorage; // Keep backward compatibility