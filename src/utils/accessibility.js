// Accessibility utilities

// Announce message to screen readers
export function announceToScreenReader(message, priority = 'polite') {
  const announcer = document.createElement('div')
  announcer.setAttribute('aria-live', priority)
  announcer.setAttribute('aria-atomic', 'true')
  announcer.className = 'sr-only'
  announcer.textContent = message
  document.body.appendChild(announcer)
  setTimeout(() => announcer.remove(), 1000)
}

// Trap focus within an element
export function trapFocus(element) {
  const focusableElements = element.querySelectorAll(
    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
  )
  const firstElement = focusableElements[0]
  const lastElement = focusableElements[focusableElements.length - 1]

  function handleTabKey(e) {
    if (e.key !== 'Tab') return

    if (e.shiftKey) {
      if (document.activeElement === firstElement) {
        lastElement.focus()
        e.preventDefault()
      }
    } else {
      if (document.activeElement === lastElement) {
        firstElement.focus()
        e.preventDefault()
      }
    }
  }

  element.addEventListener('keydown', handleTabKey)
  return () => element.removeEventListener('keydown', handleTabKey)
}

// Skip to main content
export function skipToMainContent() {
  const main = document.querySelector('main')
  if (main) {
    main.tabIndex = -1
    main.focus()
  }
}

// Check if element is visible
export function isElementVisible(element) {
  const style = window.getComputedStyle(element)
  return style.display !== 'none' && style.visibility !== 'hidden' && style.opacity !== '0'
}

// Get accessible label
export function getAccessibleLabel(element) {
  return (
    element.getAttribute('aria-label') ||
    element.getAttribute('aria-labelledby') ||
    element.getAttribute('title') ||
    element.textContent
  )
}

// High contrast mode detection
export function isHighContrastMode() {
  return window.matchMedia('(prefers-contrast: high)').matches
}

// Reduced motion detection
export function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

// Screen reader detection
export function isScreenReader() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

// Focus visible polyfill
export function setupFocusVisible() {
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') {
      document.body.classList.add('keyboard-navigation')
    }
  })

  document.addEventListener('mousedown', () => {
    document.body.classList.remove('keyboard-navigation')
  })
}

// ARIA live region manager
class LiveRegionManager {
  constructor() {
    this.regions = {}
  }

  createRegion(id, priority = 'polite') {
    if (this.regions[id]) return this.regions[id]

    const region = document.createElement('div')
    region.id = id
    region.setAttribute('aria-live', priority)
    region.setAttribute('aria-atomic', 'true')
    region.className = 'sr-only'
    document.body.appendChild(region)
    this.regions[id] = region
    return region
  }

  announce(regionId, message) {
    const region = this.regions[regionId] || this.createRegion(regionId)
    region.textContent = ''
    setTimeout(() => {
      region.textContent = message
    }, 100)
  }

  clear(regionId) {
    const region = this.regions[regionId]
    if (region) {
      region.textContent = ''
    }
  }

  removeRegion(regionId) {
    const region = this.regions[regionId]
    if (region) {
      region.remove()
      delete this.regions[regionId]
    }
  }
}

export const liveRegionManager = new LiveRegionManager()

// Keyboard navigation helpers
export const KEYBOARD_KEYS = {
  ENTER: 'Enter',
  SPACE: ' ',
  ESCAPE: 'Escape',
  TAB: 'Tab',
  ARROW_UP: 'ArrowUp',
  ARROW_DOWN: 'ArrowDown',
  ARROW_LEFT: 'ArrowLeft',
  ARROW_RIGHT: 'ArrowRight',
  HOME: 'Home',
  END: 'End',
  PAGE_UP: 'PageUp',
  PAGE_DOWN: 'PageDown',
}

// Handle keyboard navigation
export function handleKeyboardNavigation(e, handlers) {
  const handler = handlers[e.key]
  if (handler) {
    e.preventDefault()
    handler(e)
  }
}

// Generate unique ID for accessibility
let idCounter = 0
export function generateAccessibleId(prefix = 'a11y') {
  return `${prefix}-${++idCounter}`
}

// ARIA attributes helper
export function getAriaAttributes(options = {}) {
  const attrs = {}

  if (options.label) attrs['aria-label'] = options.label
  if (options.labelledBy) attrs['aria-labelledby'] = options.labelledBy
  if (options.describedBy) attrs['aria-describedby'] = options.describedBy
  if (options.hidden) attrs['aria-hidden'] = 'true'
  if (options.expanded !== undefined) attrs['aria-expanded'] = String(options.expanded)
  if (options.selected !== undefined) attrs['aria-selected'] = String(options.selected)
  if (options.checked !== undefined) attrs['aria-checked'] = String(options.checked)
  if (options.disabled) attrs['aria-disabled'] = 'true'
  if (options.invalid) attrs['aria-invalid'] = 'true'
  if (options.required) attrs['aria-required'] = 'true'
  if (options.pressed !== undefined) attrs['aria-pressed'] = String(options.pressed)
  if (options.current) attrs['aria-current'] = options.current
  if (options.live) attrs['aria-live'] = options.live
  if (options.atomic) attrs['aria-atomic'] = String(options.atomic)
  if (options.busy) attrs['aria-busy'] = 'true'

  return attrs
}
