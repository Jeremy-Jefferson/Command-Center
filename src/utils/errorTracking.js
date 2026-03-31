// Error tracking utility
// This can be integrated with services like Sentry, LogRocket, etc.

const ERROR_LEVELS = {
  DEBUG: 'debug',
  INFO: 'info',
  WARNING: 'warning',
  ERROR: 'error',
  FATAL: 'fatal',
}

class ErrorTracker {
  constructor() {
    this.isInitialized = false
    this.context = {}
    this.breadcrumbs = []
  }

  // Initialize error tracking
  init(options = {}) {
    this.isInitialized = true
    this.context = options.context || {}
    console.log('Error tracking initialized')
  }

  // Set user context
  setUser(user) {
    this.context.user = user
  }

  // Set additional context
  setContext(key, value) {
    this.context[key] = value
  }

  // Add breadcrumb
  addBreadcrumb(breadcrumb) {
    this.breadcrumbs.push({
      timestamp: new Date().toISOString(),
      ...breadcrumb,
    })
    // Keep only last 50 breadcrumbs
    if (this.breadcrumbs.length > 50) {
      this.breadcrumbs.shift()
    }
  }

  // Capture exception
  captureException(error, extra = {}) {
    const errorData = {
      message: error.message || 'Unknown error',
      stack: error.stack,
      name: error.name,
      level: ERROR_LEVELS.ERROR,
      timestamp: new Date().toISOString(),
      context: { ...this.context, ...extra },
      breadcrumbs: this.breadcrumbs,
    }

    // Log to console in development
    if (import.meta.env.DEV) {
      console.error('Error captured:', errorData)
    }

    // In production, send to error tracking service
    // Example: Sentry.captureException(error, { extra })
    this.sendToService(errorData)
  }

  // Capture message
  captureMessage(message, level = ERROR_LEVELS.INFO, extra = {}) {
    const messageData = {
      message,
      level,
      timestamp: new Date().toISOString(),
      context: { ...this.context, ...extra },
      breadcrumbs: this.breadcrumbs,
    }

    if (import.meta.env.DEV) {
      console.log(`[${level.toUpperCase()}]`, messageData)
    }

    this.sendToService(messageData)
  }

  // Capture warning
  captureWarning(message, extra = {}) {
    this.captureMessage(message, ERROR_LEVELS.WARNING, extra)
  }

  // Capture info
  captureInfo(message, extra = {}) {
    this.captureMessage(message, ERROR_LEVELS.INFO, extra)
  }

  // Send to error tracking service
  sendToService(data) {
    // In production, implement actual service integration
    // Example for Sentry:
    // Sentry.captureException(new Error(data.message), {
    //   extra: data.context,
    //   level: data.level,
    // })

    // Example for LogRocket:
    // LogRocket.captureException(new Error(data.message))

    // For now, just store in localStorage for debugging
    try {
      const errors = JSON.parse(localStorage.getItem('error_logs') || '[]')
      errors.push(data)
      // Keep only last 100 errors
      if (errors.length > 100) {
        errors.shift()
      }
      localStorage.setItem('error_logs', JSON.stringify(errors))
    } catch {
      // Ignore localStorage errors
    }
  }

  // Get stored errors
  getErrors() {
    try {
      return JSON.parse(localStorage.getItem('error_logs') || '[]')
    } catch {
      return []
    }
  }

  // Clear stored errors
  clearErrors() {
    localStorage.removeItem('error_logs')
  }

  // Wrap async function with error tracking
  wrapAsync(fn, context = {}) {
    return async (...args) => {
      try {
        return await fn(...args)
      } catch (error) {
        this.captureException(error, context)
        throw error
      }
    }
  }

  // Wrap sync function with error tracking
  wrapSync(fn, context = {}) {
    return (...args) => {
      try {
        return fn(...args)
      } catch (error) {
        this.captureException(error, context)
        throw error
      }
    }
  }
}

// Create singleton instance
export const errorTracker = new ErrorTracker()

// Convenience functions
export const captureException = (error, extra) => errorTracker.captureException(error, extra)
export const captureMessage = (message, level, extra) => errorTracker.captureMessage(message, level, extra)
export const captureWarning = (message, extra) => errorTracker.captureWarning(message, extra)
export const captureInfo = (message, extra) => errorTracker.captureInfo(message, extra)
export const setUser = (user) => errorTracker.setUser(user)
export const setContext = (key, value) => errorTracker.setContext(key, value)
export const addBreadcrumb = (breadcrumb) => errorTracker.addBreadcrumb(breadcrumb)

export default errorTracker
