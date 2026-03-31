// Offline storage utilities using IndexedDB

const DB_NAME = 'command-center-db'
const DB_VERSION = 1

class OfflineStorage {
  constructor() {
    this.db = null
    this.isInitialized = false
  }

  // Initialize database
  async init() {
    if (this.isInitialized) return this.db

    return new Promise((resolve, reject) => {
      const request = indexedDB.open(DB_NAME, DB_VERSION)

      request.onerror = () => reject(request.error)
      request.onsuccess = () => {
        this.db = request.result
        this.isInitialized = true
        resolve(this.db)
      }

      request.onupgradeneeded = (event) => {
        const db = event.target.result

        // Create object stores
        if (!db.objectStoreNames.contains('projects')) {
          const projectStore = db.createObjectStore('projects', { keyPath: 'id' })
          projectStore.createIndex('status', 'status', { unique: false })
          projectStore.createIndex('category', 'category', { unique: false })
        }

        if (!db.objectStoreNames.contains('team')) {
          const teamStore = db.createObjectStore('team', { keyPath: 'id' })
          teamStore.createIndex('department', 'department', { unique: false })
          teamStore.createIndex('status', 'status', { unique: false })
        }

        if (!db.objectStoreNames.contains('analytics')) {
          db.createObjectStore('analytics', { keyPath: 'id' })
        }

        if (!db.objectStoreNames.contains('settings')) {
          db.createObjectStore('settings', { keyPath: 'key' })
        }

        if (!db.objectStoreNames.contains('syncQueue')) {
          const syncStore = db.createObjectStore('syncQueue', { keyPath: 'id', autoIncrement: true })
          syncStore.createIndex('timestamp', 'timestamp', { unique: false })
          syncStore.createIndex('type', 'type', { unique: false })
        }
      }
    })
  }

  // Get item from store
  async get(storeName, key) {
    await this.init()
    return new Promise((resolve, reject) => {
      const transaction = this.db.transaction(storeName, 'readonly')
      const store = transaction.objectStore(storeName)
      const request = store.get(key)

      request.onerror = () => reject(request.error)
      request.onsuccess = () => resolve(request.result)
    })
  }

  // Get all items from store
  async getAll(storeName) {
    await this.init()
    return new Promise((resolve, reject) => {
      const transaction = this.db.transaction(storeName, 'readonly')
      const store = transaction.objectStore(storeName)
      const request = store.getAll()

      request.onerror = () => reject(request.error)
      request.onsuccess = () => resolve(request.result)
    })
  }

  // Put item in store
  async put(storeName, item) {
    await this.init()
    return new Promise((resolve, reject) => {
      const transaction = this.db.transaction(storeName, 'readwrite')
      const store = transaction.objectStore(storeName)
      const request = store.put(item)

      request.onerror = () => reject(request.error)
      request.onsuccess = () => resolve(request.result)
    })
  }

  // Delete item from store
  async delete(storeName, key) {
    await this.init()
    return new Promise((resolve, reject) => {
      const transaction = this.db.transaction(storeName, 'readwrite')
      const store = transaction.objectStore(storeName)
      const request = store.delete(key)

      request.onerror = () => reject(request.error)
      request.onsuccess = () => resolve(request.result)
    })
  }

  // Clear store
  async clear(storeName) {
    await this.init()
    return new Promise((resolve, reject) => {
      const transaction = this.db.transaction(storeName, 'readwrite')
      const store = transaction.objectStore(storeName)
      const request = store.clear()

      request.onerror = () => reject(request.error)
      request.onsuccess = () => resolve(request.result)
    })
  }

  // Add to sync queue
  async addToSyncQueue(type, data) {
    await this.init()
    const item = {
      type,
      data,
      timestamp: Date.now(),
      synced: false,
    }
    return this.put('syncQueue', item)
  }

  // Get pending sync items
  async getPendingSync() {
    await this.init()
    const items = await this.getAll('syncQueue')
    return items.filter((item) => !item.synced)
  }

  // Mark item as synced
  async markSynced(id) {
    await this.init()
    const item = await this.get('syncQueue', id)
    if (item) {
      item.synced = true
      return this.put('syncQueue', item)
    }
  }

  // Clear synced items
  async clearSynced() {
    await this.init()
    const items = await this.getAll('syncQueue')
    const syncedItems = items.filter((item) => item.synced)
    for (const item of syncedItems) {
      await this.delete('syncQueue', item.id)
    }
  }
}

export const offlineStorage = new OfflineStorage()

// Cache utilities
const CACHE_PREFIX = 'cc-cache-'
const CACHE_DURATION = 5 * 60 * 1000 // 5 minutes

export function setCache(key, data, duration = CACHE_DURATION) {
  const item = {
    data,
    timestamp: Date.now(),
    duration,
  }
  localStorage.setItem(CACHE_PREFIX + key, JSON.stringify(item))
}

export function getCache(key) {
  const item = localStorage.getItem(CACHE_PREFIX + key)
  if (!item) return null

  const { data, timestamp, duration } = JSON.parse(item)
  if (Date.now() - timestamp > duration) {
    localStorage.removeItem(CACHE_PREFIX + key)
    return null
  }

  return data
}

export function clearCache(key) {
  if (key) {
    localStorage.removeItem(CACHE_PREFIX + key)
  } else {
    // Clear all cache
    Object.keys(localStorage)
      .filter((k) => k.startsWith(CACHE_PREFIX))
      .forEach((k) => localStorage.removeItem(k))
  }
}

// Offline detection
export function isOnline() {
  return navigator.onLine
}

export function onOnlineStatusChange(callback) {
  const handleOnline = () => callback(true)
  const handleOffline = () => callback(false)

  window.addEventListener('online', handleOnline)
  window.addEventListener('offline', handleOffline)

  return () => {
    window.removeEventListener('online', handleOnline)
    window.removeEventListener('offline', handleOffline)
  }
}

// Sync manager
class SyncManager {
  constructor() {
    this.isSyncing = false
    this.listeners = []
  }

  // Add sync listener
  addListener(listener) {
    this.listeners.push(listener)
    return () => {
      this.listeners = this.listeners.filter((l) => l !== listener)
    }
  }

  // Notify listeners
  notify(event, data) {
    this.listeners.forEach((listener) => listener(event, data))
  }

  // Start sync
  async sync() {
    if (this.isSyncing) return

    this.isSyncing = true
    this.notify('syncStart')

    try {
      const pendingItems = await offlineStorage.getPendingSync()

      for (const item of pendingItems) {
        try {
          // Simulate API call
          await new Promise((resolve) => setTimeout(resolve, 100))
          await offlineStorage.markSynced(item.id)
          this.notify('syncItem', { id: item.id, success: true })
        } catch (error) {
          this.notify('syncItem', { id: item.id, success: false, error })
        }
      }

      await offlineStorage.clearSynced()
      this.notify('syncComplete')
    } catch (error) {
      this.notify('syncError', error)
    } finally {
      this.isSyncing = false
    }
  }

  // Auto sync when online
  setupAutoSync() {
    onOnlineStatusChange((isOnline) => {
      if (isOnline) {
        this.sync()
      }
    })
  }
}

export const syncManager = new SyncManager()
