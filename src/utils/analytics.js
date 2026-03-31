// Advanced analytics utilities

// Track page view
export function trackPageView(page, properties = {}) {
  console.log('Page view:', page, properties)
  // Integration with analytics services like Google Analytics, Mixpanel, etc.
}

// Track event
export function trackEvent(category, action, label = null, value = null) {
  console.log('Event:', { category, action, label, value })
  // Integration with analytics services
}

// Track user timing
export function trackTiming(category, variable, time, label = null) {
  console.log('Timing:', { category, variable, time, label })
  // Integration with analytics services
}

// Track exception
export function trackException(description, fatal = false) {
  console.log('Exception:', { description, fatal })
  // Integration with error tracking services
}

// User behavior tracking
class UserBehaviorTracker {
  constructor() {
    this.events = []
    this.sessionId = this.generateSessionId()
    this.startTime = Date.now()
  }

  generateSessionId() {
    return 'session_' + Math.random().toString(36).substr(2, 9)
  }

  track(action, data = {}) {
    const event = {
      sessionId: this.sessionId,
      action,
      timestamp: Date.now(),
      timeSinceStart: Date.now() - this.startTime,
      ...data,
    }

    this.events.push(event)
    console.log('User action:', event)

    // Keep only last 1000 events
    if (this.events.length > 1000) {
      this.events = this.events.slice(-1000)
    }

    return event
  }

  getEvents() {
    return this.events
  }

  getSessionDuration() {
    return Date.now() - this.startTime
  }

  getEventCount(action) {
    return this.events.filter((e) => e.action === action).length
  }
}

export const userBehavior = new UserBehaviorTracker()

// Conversion funnel tracking
class FunnelTracker {
  constructor(steps) {
    this.steps = steps
    this.currentStep = 0
    this.startTime = Date.now()
  }

  nextStep(data = {}) {
    if (this.currentStep < this.steps.length) {
      const step = this.steps[this.currentStep]
      this.currentStep++

      console.log('Funnel step:', {
        step: step.name,
        stepNumber: this.currentStep,
        timeSinceStart: Date.now() - this.startTime,
        ...data,
      })

      return step
    }
    return null
  }

  complete(data = {}) {
    console.log('Funnel complete:', {
      steps: this.steps.length,
      totalTime: Date.now() - this.startTime,
      ...data,
    })
  }

  abandon(reason = null) {
    console.log('Funnel abandoned:', {
      atStep: this.currentStep,
      reason,
      timeSpent: Date.now() - this.startTime,
    })
  }
}

export function createFunnel(steps) {
  return new FunnelTracker(steps)
}

// A/B testing utilities
class ABTestManager {
  constructor() {
    this.tests = new Map()
  }

  registerTest(testId, variants, weights = null) {
    const totalWeight = weights ? weights.reduce((a, b) => a + b, 0) : variants.length
    const normalizedWeights = weights
      ? weights.map((w) => w / totalWeight)
      : variants.map(() => 1 / variants.length)

    this.tests.set(testId, {
      variants,
      weights: normalizedWeights,
      assignments: new Map(),
    })
  }

  getVariant(testId, userId) {
    const test = this.tests.get(testId)
    if (!test) return null

    // Check if user already assigned
    if (test.assignments.has(userId)) {
      return test.assignments.get(userId)
    }

    // Assign variant based on weights
    const random = Math.random()
    let cumulative = 0

    for (let i = 0; i < test.variants.length; i++) {
      cumulative += test.weights[i]
      if (random <= cumulative) {
        const variant = test.variants[i]
        test.assignments.set(userId, variant)
        console.log('A/B test assignment:', { testId, userId, variant })
        return variant
      }
    }

    return test.variants[0]
  }

  trackConversion(testId, userId, conversionType = 'default') {
    const variant = this.getVariant(testId, userId)
    console.log('A/B test conversion:', { testId, userId, variant, conversionType })
  }
}

export const abTestManager = new ABTestManager()

// Cohort analysis
class CohortAnalyzer {
  constructor() {
    this.cohorts = new Map()
  }

  addUserToCohort(cohortId, userId, data = {}) {
    if (!this.cohorts.has(cohortId)) {
      this.cohorts.set(cohortId, {
        id: cohortId,
        users: new Map(),
        createdAt: Date.now(),
      })
    }

    const cohort = this.cohorts.get(cohortId)
    cohort.users.set(userId, {
      userId,
      joinedAt: Date.now(),
      ...data,
    })
  }

  getCohort(cohortId) {
    return this.cohorts.get(cohortId)
  }

  getCohortRetention(cohortId, days) {
    const cohort = this.cohorts.get(cohortId)
    if (!cohort) return 0

    const now = Date.now()
    const activeUsers = Array.from(cohort.users.values()).filter((user) => {
      const daysSinceJoin = (now - user.joinedAt) / (1000 * 60 * 60 * 24)
      return daysSinceJoin <= days
    })

    return activeUsers.length / cohort.users.size
  }
}

export const cohortAnalyzer = new CohortAnalyzer()

// Predictive analytics
export function predictTrend(data, periods = 5) {
  if (data.length < 2) return []

  // Simple linear regression
  const n = data.length
  const x = data.map((_, i) => i)
  const y = data

  const sumX = x.reduce((a, b) => a + b, 0)
  const sumY = y.reduce((a, b) => a + b, 0)
  const sumXY = x.reduce((sum, xi, i) => sum + xi * y[i], 0)
  const sumXX = x.reduce((sum, xi) => sum + xi * xi, 0)

  const slope = (n * sumXY - sumX * sumY) / (n * sumXX - sumX * sumX)
  const intercept = (sumY - slope * sumX) / n

  // Predict future values
  const predictions = []
  for (let i = 0; i < periods; i++) {
    const futureX = n + i
    const prediction = slope * futureX + intercept
    predictions.push(Math.max(0, prediction))
  }

  return predictions
}

// Anomaly detection
export function detectAnomalies(data, threshold = 2) {
  if (data.length < 3) return []

  const mean = data.reduce((a, b) => a + b, 0) / data.length
  const variance = data.reduce((sum, val) => sum + Math.pow(val - mean, 2), 0) / data.length
  const stdDev = Math.sqrt(variance)

  return data
    .map((value, index) => ({
      index,
      value,
      isAnomaly: Math.abs(value - mean) > threshold * stdDev,
      deviation: (value - mean) / stdDev,
    }))
    .filter((item) => item.isAnomaly)
}

// Data aggregation
export function aggregateData(data, groupBy, aggregateFn) {
  const groups = {}

  data.forEach((item) => {
    const key = item[groupBy]
    if (!groups[key]) {
      groups[key] = []
    }
    groups[key].push(item)
  })

  return Object.entries(groups).map(([key, items]) => ({
    [groupBy]: key,
    ...aggregateFn(items),
  }))
}

// Moving average
export function calculateMovingAverage(data, windowSize) {
  const result = []

  for (let i = 0; i < data.length; i++) {
    const start = Math.max(0, i - windowSize + 1)
    const window = data.slice(start, i + 1)
    const average = window.reduce((a, b) => a + b, 0) / window.length
    result.push(average)
  }

  return result
}

// Growth rate calculation
export function calculateGrowthRate(current, previous) {
  if (previous === 0) return current > 0 ? 100 : 0
  return ((current - previous) / previous) * 100
}
