import { ChatSession } from "../types/session";

interface OfflineData {
  sessions: ChatSession[];
  user: any;
  settings: any;
  lastSync: Date;
}

class OfflineStorageManager {
  private dbName = "MAITRI";
  private version = 1;
  private db: IDBDatabase | null = null;
  private initialized = false;
  private isSecurityRestricted = false;
  private memoryStorage: Map<string, any> = new Map();
  private initAttempted = false;

  async init(): Promise<void> {
    if (this.initialized || this.initAttempted) return;
    this.initAttempted = true;

    return new Promise((resolve) => {
      try {
        // First, check if we're in a secure context and IndexedDB is available
        if (
          typeof window === "undefined" ||
          !("indexedDB" in window) ||
          !window.indexedDB
        ) {
          this.isSecurityRestricted = true;
          this.initialized = true;
          resolve();
          return;
        }

        // Test basic IndexedDB availability with a simple check
        let testRequest: IDBOpenDBRequest;
        try {
          testRequest = indexedDB.open("__test__", 1);
        } catch (error) {
          this.isSecurityRestricted = true;
          this.initialized = true;
          resolve();
          return;
        }

        const timeout = setTimeout(() => {
          if (!this.initialized) {
            this.isSecurityRestricted = true;
            this.initialized = true;
            resolve();
          }
        }, 1000); // Short timeout for fast detection

        testRequest.onerror = () => {
          clearTimeout(timeout);
          this.isSecurityRestricted = true;
          this.initialized = true;
          resolve();
        };

        testRequest.onsuccess = () => {
          clearTimeout(timeout);
          try {
            testRequest.result.close();
            indexedDB.deleteDatabase("__test__");
            
            // Now try to open the real database
            this.openRealDatabase().then(() => {
              this.initialized = true;
              resolve();
            }).catch(() => {
              this.isSecurityRestricted = true;
              this.initialized = true;
              resolve();
            });
          } catch (error) {
            this.isSecurityRestricted = true;
            this.initialized = true;
            resolve();
          }
        };

        testRequest.onupgradeneeded = () => {
          clearTimeout(timeout);
          try {
            testRequest.result.close();
            indexedDB.deleteDatabase("__test__");
            
            this.openRealDatabase().then(() => {
              this.initialized = true;
              resolve();
            }).catch(() => {
              this.isSecurityRestricted = true;
              this.initialized = true;
              resolve();
            });
          } catch (error) {
            this.isSecurityRestricted = true;
            this.initialized = true;
            resolve();
          }
        };

      } catch (error) {
        this.isSecurityRestricted = true;
        this.initialized = true;
        resolve();
      }
    });
  }

  private async openRealDatabase(): Promise<void> {
    return new Promise((resolve, reject) => {
      try {
        const request = indexedDB.open(this.dbName, this.version);

        request.onerror = () => {
          reject(request.error);
        };

        request.onsuccess = () => {
          this.db = request.result;
          resolve();
        };

        request.onupgradeneeded = (event) => {
          try {
            const db = (event.target as IDBOpenDBRequest).result;

            // Create object stores
            if (!db.objectStoreNames.contains("sessions")) {
              const sessionStore = db.createObjectStore("sessions", { keyPath: "id" });
              sessionStore.createIndex("startTime", "startTime");
            }

            if (!db.objectStoreNames.contains("user")) {
              db.createObjectStore("user", { keyPath: "id" });
            }

            if (!db.objectStoreNames.contains("settings")) {
              db.createObjectStore("settings", { keyPath: "key" });
            }
          } catch (error) {
            reject(error);
          }
        };
      } catch (error) {
        reject(error);
      }
    });
  }

  async saveSession(session: ChatSession): Promise<void> {
    try {
      await this.ensureInitialized();
      
      if (this.isSecurityRestricted) {
        // Use memory storage
        const sessions = this.memoryStorage.get("sessions") || {};
        sessions[session.id] = session;
        this.memoryStorage.set("sessions", sessions);
        return;
      }

      if (this.db) {
        return this.saveToIndexedDB("sessions", session);
      } else {
        return this.saveToLocalStorage("sessions", session, session.id);
      }
    } catch (error) {
      // Silent fallback to memory storage
      const sessions = this.memoryStorage.get("sessions") || {};
      sessions[session.id] = session;
      this.memoryStorage.set("sessions", sessions);
    }
  }

  async getSessions(): Promise<ChatSession[]> {
    try {
      await this.ensureInitialized();
      
      if (this.isSecurityRestricted) {
        const sessions = this.memoryStorage.get("sessions") || {};
        return Object.values(sessions) as ChatSession[];
      }

      if (this.db) {
        return this.getFromIndexedDB("sessions");
      } else {
        return this.getFromLocalStorage("sessions") || [];
      }
    } catch (error) {
      const sessions = this.memoryStorage.get("sessions") || {};
      return Object.values(sessions) as ChatSession[];
    }
  }

  async getAllSessions(): Promise<ChatSession[]> {
    return this.getSessions();
  }

  async saveUser(user: any): Promise<void> {
    try {
      await this.ensureInitialized();
      
      if (this.isSecurityRestricted) {
        this.memoryStorage.set("user", user);
        return;
      }

      if (this.db && user && user.id) {
        return this.saveToIndexedDB("user", user);
      } else {
        return this.saveToLocalStorage("user", user, "current");
      }
    } catch (error) {
      this.memoryStorage.set("user", user);
    }
  }

  async getUser(): Promise<any> {
    try {
      await this.ensureInitialized();
      
      if (this.isSecurityRestricted) {
        return this.memoryStorage.get("user") || null;
      }

      if (this.db) {
        const users = await this.getFromIndexedDB("user");
        return users[0] || null;
      } else {
        const userData = this.getFromLocalStorage("user");
        return userData?.current || null;
      }
    } catch (error) {
      return this.memoryStorage.get("user") || null;
    }
  }

  async saveSettings(settings: any): Promise<void> {
    try {
      await this.ensureInitialized();
      
      if (this.isSecurityRestricted) {
        this.memoryStorage.set("settings", settings);
        return;
      }

      if (this.db) {
        return this.saveToIndexedDB("settings", { key: "app", ...settings });
      } else {
        return this.saveToLocalStorage("settings", settings, "app");
      }
    } catch (error) {
      this.memoryStorage.set("settings", settings);
    }
  }

  async getSettings(): Promise<any> {
    try {
      await this.ensureInitialized();
      
      if (this.isSecurityRestricted) {
        return this.memoryStorage.get("settings") || {};
      }

      if (this.db) {
        const settings = await this.getFromIndexedDB("settings");
        return settings.find((s) => s.key === "app") || {};
      } else {
        const settingsData = this.getFromLocalStorage("settings");
        return settingsData?.app || {};
      }
    } catch (error) {
      return this.memoryStorage.get("settings") || {};
    }
  }

  private async ensureInitialized(): Promise<void> {
    if (!this.initialized && !this.initAttempted) {
      await this.init();
    }
  }

  // IndexedDB methods
  private saveToIndexedDB(storeName: string, data: any): Promise<void> {
    return new Promise((resolve, reject) => {
      try {
        if (!this.db) {
          reject(new Error("Database not initialized"));
          return;
        }

        const transaction = this.db.transaction([storeName], "readwrite");
        const store = transaction.objectStore(storeName);
        const request = store.put(data);

        request.onsuccess = () => resolve();
        request.onerror = () => reject(request.error);
        transaction.onerror = () => reject(transaction.error);
      } catch (error) {
        reject(error);
      }
    });
  }

  private getFromIndexedDB(storeName: string): Promise<any[]> {
    return new Promise((resolve, reject) => {
      try {
        if (!this.db) {
          reject(new Error("Database not initialized"));
          return;
        }

        const transaction = this.db.transaction([storeName], "readonly");
        const store = transaction.objectStore(storeName);
        const request = store.getAll();

        request.onsuccess = () => resolve(request.result || []);
        request.onerror = () => reject(request.error);
        transaction.onerror = () => reject(transaction.error);
      } catch (error) {
        reject(error);
      }
    });
  }

  // LocalStorage fallback methods
  private saveToLocalStorage(namespace: string, data: any, key: string): Promise<void> {
    return new Promise((resolve) => {
      try {
        if (typeof window === "undefined" || typeof localStorage === "undefined") {
          resolve();
          return;
        }

        const existing = JSON.parse(localStorage.getItem(`maitri_${namespace}`) || "{}");
        existing[key] = data;
        localStorage.setItem(`maitri_${namespace}`, JSON.stringify(existing));
        resolve();
      } catch (error) {
        // Silent fallback - no console warnings for expected behavior
        resolve();
      }
    });
  }

  private getFromLocalStorage(namespace: string): any {
    try {
      if (typeof window === "undefined" || typeof localStorage === "undefined") {
        return {};
      }
      return JSON.parse(localStorage.getItem(`maitri_${namespace}`) || "{}");
    } catch (error) {
      return {};
    }
  }

  // Network status methods
  isOnline(): boolean {
    try {
      return typeof navigator !== "undefined" ? navigator.onLine : true;
    } catch (error) {
      return true;
    }
  }

  isStorageRestricted(): boolean {
    return this.isSecurityRestricted;
  }

  getStorageInfo(): { type: string; available: boolean; persistent: boolean } {
    if (this.isSecurityRestricted) {
      return { type: "memory", available: true, persistent: false };
    } else if (this.db) {
      return { type: "indexeddb", available: true, persistent: true };
    } else {
      try {
        localStorage.getItem("test");
        return { type: "localstorage", available: true, persistent: true };
      } catch {
        return { type: "memory", available: true, persistent: false };
      }
    }
  }

  onNetworkChange(callback: (online: boolean) => void): () => void {
    try {
      if (typeof window === "undefined") {
        return () => {};
      }

      const handleOnline = () => callback(true);
      const handleOffline = () => callback(false);

      window.addEventListener("online", handleOnline);
      window.addEventListener("offline", handleOffline);

      return () => {
        window.removeEventListener("online", handleOnline);
        window.removeEventListener("offline", handleOffline);
      };
    } catch (error) {
      return () => {};
    }
  }

  // Clear all data
  async clearAll(): Promise<void> {
    try {
      // Clear memory storage
      this.memoryStorage.clear();

      if (this.db) {
        const transaction = this.db.transaction(["sessions", "user", "settings"], "readwrite");
        await Promise.all([
          new Promise<void>((resolve, reject) => {
            try {
              const request = transaction.objectStore("sessions").clear();
              request.onsuccess = () => resolve();
              request.onerror = () => reject(request.error);
            } catch (error) {
              reject(error);
            }
          }),
          new Promise<void>((resolve, reject) => {
            try {
              const request = transaction.objectStore("user").clear();
              request.onsuccess = () => resolve();
              request.onerror = () => reject(request.error);
            } catch (error) {
              reject(error);
            }
          }),
          new Promise<void>((resolve, reject) => {
            try {
              const request = transaction.objectStore("settings").clear();
              request.onsuccess = () => resolve();
              request.onerror = () => reject(request.error);
            } catch (error) {
              reject(error);
            }
          }),
        ]);
      } else {
        if (typeof localStorage !== "undefined") {
          try {
            localStorage.removeItem("maitri_sessions");
            localStorage.removeItem("maitri_user");
            localStorage.removeItem("maitri_settings");
          } catch (error) {
            // Silent handling
          }
        }
      }
    } catch (error) {
      // Silent handling - clear memory storage at minimum
      this.memoryStorage.clear();
    }
  }
}

export const offlineStorage = new OfflineStorageManager();