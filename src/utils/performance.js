// Performance monitoring utilities

// Web Vitals tracking
export function trackWebVitals() {
  if (typeof window === 'undefined') return

  // Track CLS (Cumulative Layout Shift)
  let clsValue = 0
  let clsEntries = []

  const observer = new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) {
      if (!entry.hadRecentInput) {
        clsValue += entry.value
        clsEntries.push(entry)
      }
    }
  })

  observer.observe({ type: 'layout-shift', buffered: true })

  // Track LCP (Largest Contentful Paint)
  const lcpObserver = new PerformanceObserver((list) => {
    const entries = list.getEntries()
    const lastEntry = entries[entries.length - 1]
    console.log('LCP:', lastEntry.startTime)
  })

  lcpObserver.observe({ type: 'largest-contentful-paint', buffered: true })

  // Track FID (First Input Delay)
  const fidObserver = new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) {
      console.log('FID:', entry.processingStart - entry.startTime)
    }
  })

  fidObserver.observe({ type: 'first-input', buffered: true })

  // Track FCP (First Contentful Paint)
  const fcpObserver = new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) {
      if (entry.name === 'first-contentful-paint') {
        console.log('FCP:', entry.startTime)
      }
    }
  })

  fcpObserver.observe({ type: 'paint', buffered: true })

  return {
    getCLS: () => clsValue,
    getCLSEntries: () => clsEntries,
  }
}

// Measure component render time
export function measureRenderTime(componentName) {
  const start = performance.now()

  return {
    end: () => {
      const duration = performance.now() - start
      console.log(`${componentName} render time: ${duration.toFixed(2)}ms`)
      return duration
    },
  }
}

// Measure async operation time
export async function measureAsyncTime(operationName, asyncFn) {
  const start = performance.now()

  try {
    const result = await asyncFn()
    const duration = performance.now() - start
    console.log(`${operationName} completed in: ${duration.toFixed(2)}ms`)
    return result
  } catch (error) {
    const duration = performance.now() - start
    console.log(`${operationName} failed after: ${duration.toFixed(2)}ms`)
    throw error
  }
}

// Memory usage tracking
export function getMemoryUsage() {
  if (performance.memory) {
    return {
      usedJSHeapSize: performance.memory.usedJSHeapSize,
      totalJSHeapSize: performance.memory.totalJSHeapSize,
      jsHeapSizeLimit: performance.memory.jsHeapSizeLimit,
    }
  }
  return null
}

// Resource timing
export function getResourceTiming() {
  const resources = performance.getEntriesByType('resource')
  return resources.map((resource) => ({
    name: resource.name,
    type: resource.initiatorType,
    duration: resource.duration,
    size: resource.transferSize,
  }))
}

// Navigation timing
export function getNavigationTiming() {
  const navigation = performance.getEntriesByType('navigation')[0]
  if (!navigation) return null

  return {
    domContentLoaded: navigation.domContentLoadedEventEnd - navigation.startTime,
    loadComplete: navigation.loadEventEnd - navigation.startTime,
    domInteractive: navigation.domInteractive - navigation.startTime,
    ttfb: navigation.responseStart - navigation.startTime,
  }
}

// Long task detection
export function observeLongTasks(callback) {
  const observer = new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) {
      if (entry.duration > 50) {
        callback({
          duration: entry.duration,
          startTime: entry.startTime,
          name: entry.name,
        })
      }
    }
  })

  observer.observe({ type: 'longtask', buffered: true })
  return () => observer.disconnect()
}

// FPS monitoring
export function monitorFPS(callback) {
  let frames = 0
  let lastTime = performance.now()

  function countFrames() {
    frames++
    const currentTime = performance.now()

    if (currentTime >= lastTime + 1000) {
      callback(frames)
      frames = 0
      lastTime = currentTime
    }

    requestAnimationFrame(countFrames)
  }

  requestAnimationFrame(countFrames)
}

// Bundle size tracking
export function trackBundleSize() {
  const scripts = document.querySelectorAll('script[src]')
  let totalSize = 0

  scripts.forEach((script) => {
    const src = script.getAttribute('src')
    if (src && !src.startsWith('http')) {
      // Estimate size based on script content
      totalSize += script.textContent?.length || 0
    }
  })

  return totalSize
}

// Performance budget checker
export function checkPerformanceBudget(budgets) {
  const results = {}

  if (budgets.lcp) {
    const lcp = performance.getEntriesByType('largest-contentful-paint')[0]
    results.lcp = {
      value: lcp?.startTime || 0,
      budget: budgets.lcp,
      passed: (lcp?.startTime || 0) <= budgets.lcp,
    }
  }

  if (budgets.fid) {
    const fid = performance.getEntriesByType('first-input')[0]
    results.fid = {
      value: fid ? fid.processingStart - fid.startTime : 0,
      budget: budgets.fid,
      passed: fid ? fid.processingStart - fid.startTime <= budgets.fid : true,
    }
  }

  if (budgets.cls) {
    const cls = performance.getEntriesByType('layout-shift')
    const clsValue = cls.reduce((sum, entry) => sum + entry.value, 0)
    results.cls = {
      value: clsValue,
      budget: budgets.cls,
      passed: clsValue <= budgets.cls,
    }
  }

  return results
}
