// Security utilities

// CSRF token management
let csrfToken = null

export function generateCSRFToken() {
  const array = new Uint8Array(32)
  crypto.getRandomValues(array)
  csrfToken = Array.from(array, (byte) => byte.toString(16).padStart(2, '0')).join('')
  return csrfToken
}

export function getCSRFToken() {
  if (!csrfToken) {
    generateCSRFToken()
  }
  return csrfToken
}

export function validateCSRFToken(token) {
  return token === csrfToken
}

// Input sanitization
export function sanitizeHTML(str) {
  if (!str) return ''
  const div = document.createElement('div')
  div.textContent = str
  return div.innerHTML
}

export function sanitizeInput(input) {
  if (typeof input !== 'string') return input
  return input
    .replace(/[<>]/g, '')
    .replace(/javascript:/gi, '')
    .replace(/on\w+=/gi, '')
    .trim()
}

// XSS prevention
export function escapeHTML(str) {
  if (!str) return ''
  const map = {
    '&': '&',
    '<': '<',
    '>': '>',
    '"': '"',
    "'": '&#039;',
  }
  return str.replace(/[&<>"']/g, (char) => map[char])
}

// SQL injection prevention (for client-side validation)
export function sanitizeSQL(input) {
  if (typeof input !== 'string') return input
  return input
    .replace(/['";\\]/g, '')
    .replace(/--/g, '')
    .replace(/\/\*/g, '')
    .replace(/\*\//g, '')
    .trim()
}

// Password strength validation
export function validatePasswordStrength(password) {
  const checks = {
    length: password.length >= 8,
    uppercase: /[A-Z]/.test(password),
    lowercase: /[a-z]/.test(password),
    number: /[0-9]/.test(password),
    special: /[!@#$%^&*(),.?":{}|<>]/.test(password),
  }

  const score = Object.values(checks).filter(Boolean).length

  return {
    isValid: score >= 4,
    score,
    checks,
    strength: score <= 2 ? 'weak' : score <= 3 ? 'medium' : score <= 4 ? 'strong' : 'very-strong',
  }
}

// Rate limiting
class RateLimiter {
  constructor(maxRequests = 100, windowMs = 60000) {
    this.maxRequests = maxRequests
    this.windowMs = windowMs
    this.requests = new Map()
  }

  isAllowed(key) {
    const now = Date.now()
    const windowStart = now - this.windowMs

    if (!this.requests.has(key)) {
      this.requests.set(key, [])
    }

    const requests = this.requests.get(key).filter((time) => time > windowStart)
    this.requests.set(key, requests)

    if (requests.length >= this.maxRequests) {
      return false
    }

    requests.push(now)
    return true
  }

  getRemainingRequests(key) {
    const now = Date.now()
    const windowStart = now - this.windowMs
    const requests = this.requests.get(key) || []
    const validRequests = requests.filter((time) => time > windowStart)
    return Math.max(0, this.maxRequests - validRequests.length)
  }

  reset(key) {
    this.requests.delete(key)
  }
}

export const rateLimiter = new RateLimiter()

// Session management
class SessionManager {
  constructor() {
    this.sessionTimeout = 30 * 60 * 1000 // 30 minutes
    this.lastActivity = Date.now()
    this.setupActivityListeners()
  }

  setupActivityListeners() {
    const events = ['mousedown', 'keydown', 'scroll', 'touchstart']
    events.forEach((event) => {
      document.addEventListener(event, () => this.updateActivity())
    })
  }

  updateActivity() {
    this.lastActivity = Date.now()
  }

  isSessionValid() {
    return Date.now() - this.lastActivity < this.sessionTimeout
  }

  getRemainingTime() {
    const remaining = this.sessionTimeout - (Date.now() - this.lastActivity)
    return Math.max(0, remaining)
  }

  extendSession() {
    this.updateActivity()
  }

  setSessionTimeout(timeoutMs) {
    this.sessionTimeout = timeoutMs
  }
}

export const sessionManager = new SessionManager()

// Secure storage
export function secureSet(key, value) {
  try {
    const encrypted = btoa(JSON.stringify(value))
    localStorage.setItem(key, encrypted)
    return true
  } catch {
    return false
  }
}

export function secureGet(key) {
  try {
    const encrypted = localStorage.getItem(key)
    if (!encrypted) return null
    return JSON.parse(atob(encrypted))
  } catch {
    return null
  }
}

export function secureRemove(key) {
  localStorage.removeItem(key)
}

// Content Security Policy helpers
export function generateNonce() {
  const array = new Uint8Array(16)
  crypto.getRandomValues(array)
  return btoa(String.fromCharCode(...array))
}

// Audit logging
class AuditLogger {
  constructor() {
    this.logs = []
    this.maxLogs = 1000
  }

  log(action, details = {}) {
    const entry = {
      timestamp: new Date().toISOString(),
      action,
      details,
      userAgent: navigator.userAgent,
      url: window.location.href,
    }

    this.logs.push(entry)

    if (this.logs.length > this.maxLogs) {
      this.logs = this.logs.slice(-this.maxLogs)
    }

    console.log('Audit log:', entry)
    return entry
  }

  getLogs(filter = null) {
    if (!filter) return this.logs
    return this.logs.filter((log) => {
      if (filter.action && log.action !== filter.action) return false
      if (filter.startDate && new Date(log.timestamp) < new Date(filter.startDate)) return false
      if (filter.endDate && new Date(log.timestamp) > new Date(filter.endDate)) return false
      return true
    })
  }

  clearLogs() {
    this.logs = []
  }
}

export const auditLogger = new AuditLogger()

// Two-factor authentication helpers
export function generateTOTPSecret() {
  const array = new Uint8Array(20)
  crypto.getRandomValues(array)
  return btoa(String.fromCharCode(...array))
}

export function generateBackupCodes(count = 10) {
  const codes = []
  for (let i = 0; i < count; i++) {
    const array = new Uint8Array(4)
    crypto.getRandomValues(array)
    codes.push(Array.from(array, (byte) => byte.toString(16).padStart(2, '0')).join('').toUpperCase())
  }
  return codes
}

// Encryption helpers (for client-side, use Web Crypto API for real encryption)
export async function encryptData(data, key) {
  const encoder = new TextEncoder()
  const dataBuffer = encoder.encode(JSON.stringify(data))

  const cryptoKey = await crypto.subtle.importKey(
    'raw',
    encoder.encode(key.padEnd(32, '0').slice(0, 32)),
    { name: 'AES-GCM' },
    false,
    ['encrypt']
  )

  const iv = crypto.getRandomValues(new Uint8Array(12))
  const encrypted = await crypto.subtle.encrypt(
    { name: 'AES-GCM', iv },
    cryptoKey,
    dataBuffer
  )

  return {
    iv: btoa(String.fromCharCode(...iv)),
    data: btoa(String.fromCharCode(...new Uint8Array(encrypted))),
  }
}

export async function decryptData(encryptedData, key) {
  const encoder = new TextEncoder()
  const decoder = new TextDecoder()

  const cryptoKey = await crypto.subtle.importKey(
    'raw',
    encoder.encode(key.padEnd(32, '0').slice(0, 32)),
    { name: 'AES-GCM' },
    false,
    ['decrypt']
  )

  const iv = new Uint8Array(
    atob(encryptedData.iv)
      .split('')
      .map((char) => char.charCodeAt(0))
  )

  const data = new Uint8Array(
    atob(encryptedData.data)
      .split('')
      .map((char) => char.charCodeAt(0))
  )

  const decrypted = await crypto.subtle.decrypt(
    { name: 'AES-GCM', iv },
    cryptoKey,
    data
  )

  return JSON.parse(decoder.decode(decrypted))
}
