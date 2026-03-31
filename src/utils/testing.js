// Testing utilities

// Mock data generators for testing
export const mockGenerators = {
  user: (overrides = {}) => ({
    id: Math.random().toString(36).substr(2, 9),
    name: 'Test User',
    email: 'test@example.com',
    role: 'user',
    avatar: 'TU',
    status: 'online',
    createdAt: new Date().toISOString(),
    ...overrides,
  }),

  project: (overrides = {}) => ({
    id: Math.random().toString(36).substr(2, 9),
    name: 'Test Project',
    description: 'A test project',
    status: 'active',
    progress: 50,
    priority: 'medium',
    team: ['TU'],
    dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString(),
    budget: 10000,
    spent: 5000,
    category: 'Development',
    createdAt: new Date().toISOString(),
    ...overrides,
  }),

  task: (overrides = {}) => ({
    id: Math.random().toString(36).substr(2, 9),
    title: 'Test Task',
    description: 'A test task',
    status: 'todo',
    priority: 'medium',
    assignee: 'TU',
    dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
    createdAt: new Date().toISOString(),
    ...overrides,
  }),

  notification: (overrides = {}) => ({
    id: Math.random().toString(36).substr(2, 9),
    title: 'Test Notification',
    message: 'This is a test notification',
    type: 'info',
    read: false,
    createdAt: new Date().toISOString(),
    ...overrides,
  }),

  invoice: (overrides = {}) => ({
    id: `INV-${Math.random().toString(36).substr(2, 6).toUpperCase()}`,
    date: new Date().toISOString(),
    amount: 100,
    status: 'paid',
    customer: 'Test Customer',
    ...overrides,
  }),
}

// Test helpers
export function createMockStore(initialState = {}) {
  let state = { ...initialState }
  const listeners = new Set()

  return {
    getState: () => state,
    setState: (newState) => {
      state = { ...state, ...newState }
      listeners.forEach((listener) => listener(state))
    },
    subscribe: (listener) => {
      listeners.add(listener)
      return () => listeners.delete(listener)
    },
    reset: () => {
      state = { ...initialState }
      listeners.forEach((listener) => listener(state))
    },
  }
}

// Wait for async operations
export function waitFor(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

// Wait for condition
export async function waitForCondition(condition, timeout = 5000, interval = 100) {
  const start = Date.now()

  while (Date.now() - start < timeout) {
    if (condition()) {
      return true
    }
    await waitFor(interval)
  }

  throw new Error('Condition not met within timeout')
}

// Mock API responses
export function mockApiResponse(data, delay = 100) {
  return new Promise((resolve) => {
    setTimeout(() => resolve({ data, status: 200 }), delay)
  })
}

export function mockApiError(message = 'API Error', delay = 100) {
  return new Promise((_, reject) => {
    setTimeout(() => reject(new Error(message)), delay)
  })
}

// Snapshot testing helper
export function createSnapshot(component) {
  return {
    toJSON: () => ({
      type: component.type,
      props: component.props,
      children: component.children,
    }),
  }
}

// Coverage helpers
export function trackCoverage() {
  const coverage = {
    branches: new Set(),
    functions: new Set(),
    lines: new Set(),
  }

  return {
    trackBranch: (name) => coverage.branches.add(name),
    trackFunction: (name) => coverage.functions.add(name),
    trackLine: (line) => coverage.lines.add(line),
    getReport: () => ({
      branches: coverage.branches.size,
      functions: coverage.functions.size,
      lines: coverage.lines.size,
    }),
  }
}

// Performance testing
export function measurePerformance(fn, iterations = 100) {
  const times = []

  for (let i = 0; i < iterations; i++) {
    const start = performance.now()
    fn()
    times.push(performance.now() - start)
  }

  return {
    min: Math.min(...times),
    max: Math.max(...times),
    avg: times.reduce((a, b) => a + b, 0) / times.length,
    median: times.sort((a, b) => a - b)[Math.floor(times.length / 2)],
  }
}

// Memory leak detection
export function detectMemoryLeaks() {
  if (!performance.memory) {
    return { supported: false }
  }

  const initial = performance.memory.usedJSHeapSize

  return {
    supported: true,
    check: () => {
      const current = performance.memory.usedJSHeapSize
      return {
        initial,
        current,
        diff: current - initial,
        leaked: current > initial * 1.5,
      }
    },
  }
}

// Test data cleanup
export function cleanupTestData() {
  // Clear localStorage
  localStorage.clear()

  // Clear sessionStorage
  sessionStorage.clear()

  // Reset any global state
  console.log('Test data cleaned up')
}

// Mock timers
export function mockTimers() {
  const originalSetTimeout = window.setTimeout
  const originalSetInterval = window.setInterval
  const originalClearTimeout = window.clearTimeout
  const originalClearInterval = window.clearInterval

  let timers = []
  let currentTime = 0

  window.setTimeout = (fn, delay) => {
    const id = timers.length
    timers.push({ id, fn, time: currentTime + delay, type: 'timeout' })
    return id
  }

  window.setInterval = (fn, delay) => {
    const id = timers.length
    timers.push({ id, fn, time: currentTime + delay, interval: delay, type: 'interval' })
    return id
  }

  window.clearTimeout = (id) => {
    timers = timers.filter((t) => t.id !== id)
  }

  window.clearInterval = (id) => {
    timers = timers.filter((t) => t.id !== id)
  }

  return {
    advance: (ms) => {
      currentTime += ms
      timers.forEach((timer) => {
        if (timer.time <= currentTime) {
          timer.fn()
          if (timer.type === 'interval') {
            timer.time += timer.interval
          }
        }
      })
      timers = timers.filter((t) => t.type === 'interval' || t.time > currentTime)
    },
    restore: () => {
      window.setTimeout = originalSetTimeout
      window.setInterval = originalSetInterval
      window.clearTimeout = originalClearTimeout
      window.clearInterval = originalClearInterval
    },
  }
}

// Test environment setup
export function setupTestEnvironment() {
  // Mock window.matchMedia
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: (query) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: () => {},
      removeListener: () => {},
      addEventListener: () => {},
      removeEventListener: () => {},
      dispatchEvent: () => {},
    }),
  })

  // Mock IntersectionObserver
  class IntersectionObserverMock {
    constructor() {
      this.observe = () => {}
      this.disconnect = () => {}
      this.unobserve = () => {}
    }
  }

  Object.defineProperty(window, 'IntersectionObserver', {
    writable: true,
    configurable: true,
    value: IntersectionObserverMock,
  })

  // Mock ResizeObserver
  class ResizeObserverMock {
    constructor() {
      this.observe = () => {}
      this.disconnect = () => {}
      this.unobserve = () => {}
    }
  }

  Object.defineProperty(window, 'ResizeObserver', {
    writable: true,
    configurable: true,
    value: ResizeObserverMock,
  })

  // Mock scrollTo
  window.scrollTo = () => {}

  console.log('Test environment setup complete')
}
