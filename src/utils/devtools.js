import React from 'react'

// Developer experience utilities

// Debug logger
class DebugLogger {
  constructor() {
    this.isEnabled = import.meta.env.DEV
    this.logs = []
    this.maxLogs = 1000
  }

  enable() {
    this.isEnabled = true
  }

  disable() {
    this.isEnabled = false
  }

  log(...args) {
    if (!this.isEnabled) return

    const entry = {
      timestamp: new Date().toISOString(),
      type: 'log',
      args,
    }

    this.logs.push(entry)
    if (this.logs.length > this.maxLogs) {
      this.logs.shift()
    }

    console.log('[DEBUG]', ...args)
  }

  warn(...args) {
    if (!this.isEnabled) return

    const entry = {
      timestamp: new Date().toISOString(),
      type: 'warn',
      args,
    }

    this.logs.push(entry)
    if (this.logs.length > this.maxLogs) {
      this.logs.shift()
    }

    console.warn('[DEBUG]', ...args)
  }

  error(...args) {
    if (!this.isEnabled) return

    const entry = {
      timestamp: new Date().toISOString(),
      type: 'error',
      args,
    }

    this.logs.push(entry)
    if (this.logs.length > this.maxLogs) {
      this.logs.shift()
    }

    console.error('[DEBUG]', ...args)
  }

  getLogs() {
    return this.logs
  }

  clearLogs() {
    this.logs = []
  }
}

export const debugLogger = new DebugLogger()

// Performance profiler
class PerformanceProfiler {
  constructor() {
    this.profiles = new Map()
  }

  start(name) {
    this.profiles.set(name, {
      startTime: performance.now(),
      marks: [],
    })
  }

  mark(name, label) {
    const profile = this.profiles.get(name)
    if (profile) {
      profile.marks.push({
        label,
        time: performance.now() - profile.startTime,
      })
    }
  }

  end(name) {
    const profile = this.profiles.get(name)
    if (profile) {
      const duration = performance.now() - profile.startTime
      console.log(`[Profiler] ${name}: ${duration.toFixed(2)}ms`)
      profile.marks.forEach((mark) => {
        console.log(`  ${mark.label}: ${mark.time.toFixed(2)}ms`)
      })
      this.profiles.delete(name)
      return duration
    }
    return null
  }
}

export const profiler = new PerformanceProfiler()

// Feature flags
class FeatureFlags {
  constructor() {
    this.flags = new Map()
  }

  setFlag(name, enabled) {
    this.flags.set(name, enabled)
  }

  isEnabled(name) {
    return this.flags.get(name) || false
  }

  getAllFlags() {
    return Object.fromEntries(this.flags)
  }

  loadFromJSON(json) {
    try {
      const flags = JSON.parse(json)
      Object.entries(flags).forEach(([name, enabled]) => {
        this.flags.set(name, enabled)
      })
    } catch (error) {
      console.error('Failed to load feature flags:', error)
    }
  }
}

export const featureFlags = new FeatureFlags()

// Mock data generator
export function generateMockData(type, count = 10) {
  const generators = {
    users: () => ({
      id: Math.random().toString(36).substr(2, 9),
      name: `User ${Math.floor(Math.random() * 1000)}`,
      email: `user${Math.floor(Math.random() * 1000)}@example.com`,
      role: ['admin', 'user', 'viewer'][Math.floor(Math.random() * 3)],
      createdAt: new Date(Date.now() - Math.random() * 10000000000).toISOString(),
    }),

    projects: () => ({
      id: Math.random().toString(36).substr(2, 9),
      name: `Project ${Math.floor(Math.random() * 1000)}`,
      status: ['active', 'completed', 'on-hold'][Math.floor(Math.random() * 3)],
      progress: Math.floor(Math.random() * 100),
      createdAt: new Date(Date.now() - Math.random() * 10000000000).toISOString(),
    }),

    tasks: () => ({
      id: Math.random().toString(36).substr(2, 9),
      title: `Task ${Math.floor(Math.random() * 1000)}`,
      status: ['todo', 'in-progress', 'done'][Math.floor(Math.random() * 3)],
      priority: ['low', 'medium', 'high'][Math.floor(Math.random() * 3)],
      createdAt: new Date(Date.now() - Math.random() * 10000000000).toISOString(),
    }),
  }

  const generator = generators[type]
  if (!generator) {
    console.warn(`No generator for type: ${type}`)
    return []
  }

  return Array.from({ length: count }, generator)
}

// Environment info
export function getEnvironmentInfo() {
  return {
    userAgent: navigator.userAgent,
    platform: navigator.platform,
    language: navigator.language,
    cookiesEnabled: navigator.cookieEnabled,
    onLine: navigator.onLine,
    screenWidth: window.screen.width,
    screenHeight: window.screen.height,
    viewportWidth: window.innerWidth,
    viewportHeight: window.innerHeight,
    devicePixelRatio: window.devicePixelRatio,
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
  }
}

// Local storage inspector
export function inspectLocalStorage() {
  const items = {}
  for (let i = 0; i < localStorage.length; i++) {
    const key = localStorage.key(i)
    try {
      items[key] = JSON.parse(localStorage.getItem(key))
    } catch {
      items[key] = localStorage.getItem(key)
    }
  }
  return items
}

// Console helpers
export function setupConsoleHelpers() {
  if (typeof window !== 'undefined') {
    window.__APP_DEBUG__ = {
      logger: debugLogger,
      profiler,
      featureFlags,
      generateMockData,
      getEnvironmentInfo,
      inspectLocalStorage,
    }
  }
}

// Error boundary helper
export function withErrorBoundary(Component, fallback = null) {
  return function WrappedComponent(props) {
    try {
      return Component(props)
    } catch (error) {
      console.error('Component error:', error)
      return fallback
    }
  }
}

// Lazy loading helper
export function lazyLoad(importFn) {
  return React.lazy(() => {
    const start = performance.now()
    return importFn().then((module) => {
      const end = performance.now()
      console.log(`Lazy load time: ${(end - start).toFixed(2)}ms`)
      return module
    })
  })
}

// Debounce helper
export function debounce(func, wait) {
  let timeout
  return function executedFunction(...args) {
    const later = () => {
      clearTimeout(timeout)
      func(...args)
    }
    clearTimeout(timeout)
    timeout = setTimeout(later, wait)
  }
}

// Throttle helper
export function throttle(func, limit) {
  let inThrottle
  return function executedFunction(...args) {
    if (!inThrottle) {
      func(...args)
      inThrottle = true
      setTimeout(() => (inThrottle = false), limit)
    }
  }
}

// Retry helper
export async function retry(fn, maxAttempts = 3, delay = 1000) {
  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await fn()
    } catch (error) {
      if (attempt === maxAttempts) {
        throw error
      }
      console.log(`Attempt ${attempt} failed, retrying in ${delay}ms...`)
      await new Promise((resolve) => setTimeout(resolve, delay))
    }
  }
}

// Cache helper
export function createCache(ttl = 60000) {
  const cache = new Map()

  return {
    get(key) {
      const item = cache.get(key)
      if (!item) return null
      if (Date.now() > item.expiry) {
        cache.delete(key)
        return null
      }
      return item.value
    },
    set(key, value) {
      cache.set(key, {
        value,
        expiry: Date.now() + ttl,
      })
    },
    delete(key) {
      cache.delete(key)
    },
    clear() {
      cache.clear()
    },
  }
}
