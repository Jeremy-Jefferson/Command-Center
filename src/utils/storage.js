/**
 * Storage Utilities
 * Provides comprehensive storage management including local storage,
 * session storage, IndexedDB wrapper, and storage quota monitoring.
 */

const DB_NAME = 'CommandCenterDB';
const DB_VERSION = 1;

let db = null;

/**
 * Local Storage Utilities
 */
export const localStorage = {
  /**
   * Set item in local storage
   * @param {string} key - Storage key
   * @param {any} value - Value to store
   */
  setItem(key, value) {
    try {
      const serialized = JSON.stringify(value);
      window.localStorage.setItem(key, serialized);
      return true;
    } catch (error) {
      console.error('Failed to set localStorage item:', error);
      return false;
    }
  },

  /**
   * Get item from local storage
   * @param {string} key - Storage key
   * @param {any} defaultValue - Default value if key doesn't exist
   * @returns {any} Stored value or default
   */
  getItem(key, defaultValue = null) {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
      console.error('Failed to get localStorage item:', error);
      return defaultValue;
    }
  },

  /**
   * Remove item from local storage
   * @param {string} key - Storage key
   */
  removeItem(key) {
    try {
      window.localStorage.removeItem(key);
      return true;
    } catch (error) {
      console.error('Failed to remove localStorage item:', error);
      return false;
    }
  },

  /**
   * Clear all local storage
   */
  clear() {
    try {
      window.localStorage.clear();
      return true;
    } catch (error) {
      console.error('Failed to clear localStorage:', error);
      return false;
    }
  },

  /**
   * Get all keys from local storage
   * @returns {string[]} Array of keys
   */
  keys() {
    return Object.keys(window.localStorage);
  },

  /**
   * Check if key exists in local storage
   * @param {string} key - Storage key
   * @returns {boolean} True if key exists
   */
  has(key) {
    return window.localStorage.getItem(key) !== null;
  },
};

/**
 * Session Storage Utilities
 */
export const sessionStorage = {
  /**
   * Set item in session storage
   * @param {string} key - Storage key
   * @param {any} value - Value to store
   */
  setItem(key, value) {
    try {
      const serialized = JSON.stringify(value);
      window.sessionStorage.setItem(key, serialized);
      return true;
    } catch (error) {
      console.error('Failed to set sessionStorage item:', error);
      return false;
    }
  },

  /**
   * Get item from session storage
   * @param {string} key - Storage key
   * @param {any} defaultValue - Default value if key doesn't exist
   * @returns {any} Stored value or default
   */
  getItem(key, defaultValue = null) {
    try {
      const item = window.sessionStorage.getItem(key);
      return item ? JSON.parse(item) : defaultValue;
    } catch (error) {
      console.error('Failed to get sessionStorage item:', error);
      return defaultValue;
    }
  },

  /**
   * Remove item from session storage
   * @param {string} key - Storage key
   */
  removeItem(key) {
    try {
      window.sessionStorage.removeItem(key);
      return true;
    } catch (error) {
      console.error('Failed to remove sessionStorage item:', error);
      return false;
    }
  },

  /**
   * Clear all session storage
   */
  clear() {
    try {
      window.sessionStorage.clear();
      return true;
    } catch (error) {
      console.error('Failed to clear sessionStorage:', error);
      return false;
    }
  },
};

/**
 * IndexedDB Wrapper
 */
export const indexedDB = {
  /**
   * Open database connection
   * @returns {Promise<IDBDatabase>} Database instance
   */
  async open() {
    if (db) return db;

    return new Promise((resolve, reject) => {
      const request = window.indexedDB.open(DB_NAME, DB_VERSION);

      request.onerror = () => reject(request.error);
      request.onsuccess = () => {
        db = request.result;
        resolve(db);
      };

      request.onupgradeneeded = (event) => {
        const database = event.target.result;

        // Create object stores
        if (!database.objectStoreNames.contains('data')) {
          database.createObjectStore('data', { keyPath: 'id', autoIncrement: true });
        }
        if (!database.objectStoreNames.contains('cache')) {
          database.createObjectStore('cache', { keyPath: 'key' });
        }
        if (!database.objectStoreNames.contains('sync')) {
          database.createObjectStore('sync', { keyPath: 'id', autoIncrement: true });
        }
      };
    });
  },

  /**
   * Add item to store
   * @param {string} storeName - Store name
   * @param {any} data - Data to add
   * @returns {Promise<number>} Added item ID
   */
  async add(storeName, data) {
    const database = await this.open();
    return new Promise((resolve, reject) => {
      const transaction = database.transaction(storeName, 'readwrite');
      const store = transaction.objectStore(storeName);
      const request = store.add(data);

      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  },

  /**
   * Get item from store
   * @param {string} storeName - Store name
   * @param {string|number} key - Item key
   * @returns {Promise<any>} Retrieved item
   */
  async get(storeName, key) {
    const database = await this.open();
    return new Promise((resolve, reject) => {
      const transaction = database.transaction(storeName, 'readonly');
      const store = transaction.objectStore(storeName);
      const request = store.get(key);

      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  },

  /**
   * Get all items from store
   * @param {string} storeName - Store name
   * @returns {Promise<any[]>} All items
   */
  async getAll(storeName) {
    const database = await this.open();
    return new Promise((resolve, reject) => {
      const transaction = database.transaction(storeName, 'readonly');
      const store = transaction.objectStore(storeName);
      const request = store.getAll();

      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  },

  /**
   * Update item in store
   * @param {string} storeName - Store name
   * @param {any} data - Data to update
   * @returns {Promise<number>} Updated item ID
   */
  async put(storeName, data) {
    const database = await this.open();
    return new Promise((resolve, reject) => {
      const transaction = database.transaction(storeName, 'readwrite');
      const store = transaction.objectStore(storeName);
      const request = store.put(data);

      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error);
    });
  },

  /**
   * Delete item from store
   * @param {string} storeName - Store name
   * @param {string|number} key - Item key
   * @returns {Promise<void>}
   */
  async delete(storeName, key) {
    const database = await this.open();
    return new Promise((resolve, reject) => {
      const transaction = database.transaction(storeName, 'readwrite');
      const store = transaction.objectStore(storeName);
      const request = store.delete(key);

      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  },

  /**
   * Clear all items from store
   * @param {string} storeName - Store name
   * @returns {Promise<void>}
   */
  async clear(storeName) {
    const database = await this.open();
    return new Promise((resolve, reject) => {
      const transaction = database.transaction(storeName, 'readwrite');
      const store = transaction.objectStore(storeName);
      const request = store.clear();

      request.onsuccess = () => resolve();
      request.onerror = () => reject(request.error);
    });
  },
};

/**
 * Storage Quota Monitoring
 */
export const quota = {
  /**
   * Get storage usage and quota
   * @returns {Promise<Object>} Storage usage info
   */
  async getUsage() {
    if ('storage' in navigator && 'estimate' in navigator.storage) {
      const estimate = await navigator.storage.estimate();
      return {
        usage: estimate.usage || 0,
        quota: estimate.quota || 0,
        usageInMB: Math.round((estimate.usage || 0) / 1024 / 1024),
        quotaInMB: Math.round((estimate.quota || 0) / 1024 / 1024),
        percentUsed: estimate.quota ? Math.round((estimate.usage / estimate.quota) * 100) : 0,
      };
    }
    return { usage: 0, quota: 0, usageInMB: 0, quotaInMB: 0, percentUsed: 0 };
  },

  /**
   * Check if storage is nearly full
   * @param {number} threshold - Percentage threshold (default 90)
   * @returns {Promise<boolean>} True if nearly full
   */
  async isNearlyFull(threshold = 90) {
    const { percentUsed } = await this.getUsage();
    return percentUsed >= threshold;
  },

  /**
   * Request persistent storage
   * @returns {Promise<boolean>} True if granted
   */
  async requestPersistence() {
    if ('storage' in navigator && 'persist' in navigator.storage) {
      return await navigator.storage.persist();
    }
    return false;
  },

  /**
   * Check if storage is persistent
   * @returns {Promise<boolean>} True if persistent
   */
  async isPersistent() {
    if ('storage' in navigator && 'persisted' in navigator.storage) {
      return await navigator.storage.persisted();
    }
    return false;
  },
};

/**
 * Cache Management
 */
export const cache = {
  /**
   * Set cache with expiration
   * @param {string} key - Cache key
   * @param {any} value - Value to cache
   * @param {number} ttl - Time to live in milliseconds
   */
  set(key, value, ttl = 3600000) {
    const item = {
      value,
      expiry: Date.now() + ttl,
    };
    localStorage.setItem(`cache_${key}`, item);
  },

  /**
   * Get cached value
   * @param {string} key - Cache key
   * @returns {any} Cached value or null if expired
   */
  get(key) {
    const item = localStorage.getItem(`cache_${key}`);
    if (!item) return null;

    if (Date.now() > item.expiry) {
      localStorage.removeItem(`cache_${key}`);
      return null;
    }

    return item.value;
  },

  /**
   * Remove cached value
   * @param {string} key - Cache key
   */
  remove(key) {
    localStorage.removeItem(`cache_${key}`);
  },

  /**
   * Clear all cache
   */
  clear() {
    const keys = localStorage.keys();
    keys.forEach((key) => {
      if (key.startsWith('cache_')) {
        localStorage.removeItem(key);
      }
    });
  },

  /**
   * Clear expired cache entries
   */
  clearExpired() {
    const keys = localStorage.keys();
    keys.forEach((key) => {
      if (key.startsWith('cache_')) {
        const item = localStorage.getItem(key);
        if (item && Date.now() > item.expiry) {
          localStorage.removeItem(key);
        }
      }
    });
  },
};

/**
 * Storage Event Listener
 * @param {Function} callback - Callback function
 * @returns {Function} Cleanup function
 */
export function onStorageChange(callback) {
  const handler = (event) => {
    callback({
      key: event.key,
      oldValue: event.oldValue ? JSON.parse(event.oldValue) : null,
      newValue: event.newValue ? JSON.parse(event.newValue) : null,
      storageArea: event.storageArea,
    });
  };

  window.addEventListener('storage', handler);
  return () => window.removeEventListener('storage', handler);
}

export default {
  localStorage,
  sessionStorage,
  indexedDB,
  quota,
  cache,
  onStorageChange,
};
