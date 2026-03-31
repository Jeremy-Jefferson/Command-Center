/**
 * Offline Support Utilities
 * Provides offline detection, data synchronization, and cache management
 * for a seamless offline experience.
 */

const OFFLINE_QUEUE_KEY = 'offline_queue';
const SYNC_STATUS_KEY = 'sync_status';

let offlineListeners = [];
let syncInProgress = false;

/**
 * Check if currently online
 * @returns {boolean} True if online
 */
export function isOnline() {
  return navigator.onLine;
}

/**
 * Check if currently offline
 * @returns {boolean} True if offline
 */
export function isOffline() {
  return !navigator.onLine;
}

/**
 * Initialize offline detection
 */
export function initOfflineDetection() {
  window.addEventListener('online', handleOnline);
  window.addEventListener('offline', handleOffline);
}

/**
 * Handle online event
 */
function handleOnline() {
  notifyListeners('online');
  processOfflineQueue();
}

/**
 * Handle offline event
 */
function handleOffline() {
  notifyListeners('offline');
}

/**
 * Subscribe to online/offline status changes
 * @param {Function} listener - Callback function
 * @returns {Function} Unsubscribe function
 */
export function subscribeToOfflineStatus(listener) {
  offlineListeners.push(listener);
  return () => {
    offlineListeners = offlineListeners.filter((l) => l !== listener);
  };
}

/**
 * Notify all listeners of status change
 * @param {string} status - 'online' or 'offline'
 */
function notifyListeners(status) {
  offlineListeners.forEach((listener) => listener(status));
}

/**
 * Offline Queue Management
 */
export const offlineQueue = {
  /**
   * Add action to offline queue
   * @param {Object} action - Action to queue
   */
  add(action) {
    const queue = this.getAll();
    queue.push({
      ...action,
      id: Date.now(),
      timestamp: new Date().toISOString(),
      status: 'pending',
    });
    localStorage.setItem(OFFLINE_QUEUE_KEY, JSON.stringify(queue));
  },

  /**
   * Get all queued actions
   * @returns {Object[]} Queued actions
   */
  getAll() {
    try {
      const queue = localStorage.getItem(OFFLINE_QUEUE_KEY);
      return queue ? JSON.parse(queue) : [];
    } catch (error) {
      console.error('Failed to get offline queue:', error);
      return [];
    }
  },

  /**
   * Remove action from queue
   * @param {number} actionId - Action ID to remove
   */
  remove(actionId) {
    const queue = this.getAll().filter((action) => action.id !== actionId);
    localStorage.setItem(OFFLINE_QUEUE_KEY, JSON.stringify(queue));
  },

  /**
   * Clear all queued actions
   */
  clear() {
    localStorage.setItem(OFFLINE_QUEUE_KEY, JSON.stringify([]));
  },

  /**
   * Get pending actions count
   * @returns {number} Number of pending actions
   */
  getPendingCount() {
    return this.getAll().filter((action) => action.status === 'pending').length;
  },

  /**
   * Mark action as completed
   * @param {number} actionId - Action ID
   */
  markCompleted(actionId) {
    const queue = this.getAll().map((action) =>
      action.id === actionId ? { ...action, status: 'completed' } : action
    );
    localStorage.setItem(OFFLINE_QUEUE_KEY, JSON.stringify(queue));
  },

  /**
   * Mark action as failed
   * @param {number} actionId - Action ID
   * @param {string} error - Error message
   */
  markFailed(actionId, error) {
    const queue = this.getAll().map((action) =>
      action.id === actionId ? { ...action, status: 'failed', error } : action
    );
    localStorage.setItem(OFFLINE_QUEUE_KEY, JSON.stringify(queue));
  },
};

/**
 * Process offline queue when back online
 */
async function processOfflineQueue() {
  if (syncInProgress) return;

  const queue = offlineQueue.getAll();
  const pendingActions = queue.filter((action) => action.status === 'pending');

  if (pendingActions.length === 0) return;

  syncInProgress = true;
  notifyListeners('syncing');

  for (const action of pendingActions) {
    try {
      await executeAction(action);
      offlineQueue.markCompleted(action.id);
    } catch (error) {
      console.error('Failed to process offline action:', error);
      offlineQueue.markFailed(action.id, error.message);
    }
  }

  syncInProgress = false;
  notifyListeners('synced');
}

/**
 * Execute a queued action
 * @param {Object} action - Action to execute
 */
async function executeAction(action) {
  // This would be implemented based on your API structure
  // Example:
  // const response = await fetch(action.url, {
  //   method: action.method,
  //   headers: action.headers,
  //   body: action.body,
  // });
  // if (!response.ok) throw new Error('Request failed');
  console.log('Executing offline action:', action);
}

/**
 * Data Synchronization
 */
export const sync = {
  /**
   * Get sync status
   * @returns {Object} Sync status
   */
  getStatus() {
    try {
      const status = localStorage.getItem(SYNC_STATUS_KEY);
      return status ? JSON.parse(status) : { lastSync: null, status: 'idle' };
    } catch {
      return { lastSync: null, status: 'idle' };
    }
  },

  /**
   * Set sync status
   * @param {Object} status - Sync status
   */
  setStatus(status) {
    localStorage.setItem(SYNC_STATUS_KEY, JSON.stringify(status));
  },

  /**
   * Start sync
   */
  start() {
    this.setStatus({
      lastSync: new Date().toISOString(),
      status: 'syncing',
    });
  },

  /**
   * Complete sync
   */
  complete() {
    this.setStatus({
      lastSync: new Date().toISOString(),
      status: 'completed',
    });
  },

  /**
   * Fail sync
   * @param {string} error - Error message
   */
  fail(error) {
    this.setStatus({
      lastSync: new Date().toISOString(),
      status: 'failed',
      error,
    });
  },

  /**
   * Check if sync is needed
   * @param {number} interval - Sync interval in milliseconds (default 5 minutes)
   * @returns {boolean} True if sync is needed
   */
  isNeeded(interval = 300000) {
    const { lastSync } = this.getStatus();
    if (!lastSync) return true;
    return Date.now() - new Date(lastSync).getTime() > interval;
  },
};

/**
 * Offline Storage with sync
 */
export const offlineStorage = {
  /**
   * Save data for offline use
   * @param {string} key - Storage key
   * @param {any} data - Data to save
   */
  save(key, data) {
    const item = {
      data,
      timestamp: Date.now(),
      synced: isOnline,
    };
    localStorage.setItem(`offline_${key}`, JSON.stringify(item));
  },

  /**
   * Get offline data
   * @param {string} key - Storage key
   * @returns {any} Stored data
   */
  get(key) {
    try {
      const item = localStorage.getItem(`offline_${key}`);
      return item ? JSON.parse(item).data : null;
    } catch (error) {
      console.error('Failed to get offline data:', error);
      return null;
    }
  },

  /**
   * Remove offline data
   * @param {string} key - Storage key
   */
  remove(key) {
    localStorage.removeItem(`offline_${key}`);
  },

  /**
   * Get all offline data keys
   * @returns {string[]} Array of keys
   */
  keys() {
    return Object.keys(localStorage)
      .filter((key) => key.startsWith('offline_'))
      .map((key) => key.replace('offline_', ''));
  },

  /**
   * Clear all offline data
   */
  clear() {
    Object.keys(localStorage)
      .filter((key) => key.startsWith('offline_'))
      .forEach((key) => localStorage.removeItem(key));
  },

  /**
   * Get unsynced data
   * @returns {Object[]} Array of unsynced items
   */
  getUnsynced() {
    const unsynced = [];
    Object.keys(localStorage)
      .filter((key) => key.startsWith('offline_'))
      .forEach((key) => {
        try {
          const item = JSON.parse(localStorage.getItem(key));
          if (!item.synced) {
            unsynced.push({ key: key.replace('offline_', ''), ...item });
          }
        } catch (error) {
          console.error('Failed to parse offline item:', error);
        }
      });
    return unsynced;
  },
};

/**
 * Service Worker Registration
 */
export const serviceWorker = {
  /**
   * Register service worker
   * @param {string} scriptUrl - Service worker script URL
   * @returns {Promise<ServiceWorkerRegistration>}
   */
  async register(scriptUrl = '/sw.js') {
    if ('serviceWorker' in navigator) {
      try {
        const registration = await navigator.serviceWorker.register(scriptUrl);
        console.log('Service Worker registered:', registration);
        return registration;
      } catch (error) {
        console.error('Service Worker registration failed:', error);
        throw error;
      }
    }
    throw new Error('Service Worker not supported');
  },

  /**
   * Unregister service worker
   * @returns {Promise<boolean>}
   */
  async unregister() {
    if ('serviceWorker' in navigator) {
      const registration = await navigator.serviceWorker.ready;
      return registration.unregister();
    }
    return false;
  },

  /**
   * Check if service worker is supported
   * @returns {boolean}
   */
  isSupported() {
    return 'serviceWorker' in navigator;
  },
};

/**
 * Network quality detection
 */
export const networkQuality = {
  /**
   * Get connection info
   * @returns {Object} Connection info
   */
  getConnectionInfo() {
    if ('connection' in navigator) {
      const conn = navigator.connection;
      return {
        effectiveType: conn.effectiveType,
        downlink: conn.downlink,
        rtt: conn.rtt,
        saveData: conn.saveData,
      };
    }
    return null;
  },

  /**
   * Check if connection is slow
   * @returns {boolean}
   */
  isSlow() {
    const info = this.getConnectionInfo();
    if (!info) return false;
    return info.effectiveType === 'slow-2g' || info.effectiveType === '2g';
  },

  /**
   * Check if data saver is enabled
   * @returns {boolean}
   */
  isDataSaverEnabled() {
    const info = this.getConnectionInfo();
    return info ? info.saveData : false;
  },
};

export default {
  isOnline,
  isOffline,
  initOfflineDetection,
  subscribeToOfflineStatus,
  offlineQueue,
  sync,
  offlineStorage,
  serviceWorker,
  networkQuality,
};
