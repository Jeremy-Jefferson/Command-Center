// Breakpoints
export const BREAKPOINTS = {
  sm: 640,
  md: 768,
  lg: 1024,
  xl: 1280,
  '2xl': 1536,
}

// Status types
export const STATUS = {
  ACTIVE: 'active',
  INACTIVE: 'inactive',
  PENDING: 'pending',
  COMPLETED: 'completed',
  AT_RISK: 'at-risk',
  FAILED: 'failed',
  SUCCESS: 'success',
  WARNING: 'warning',
  ERROR: 'error',
  INFO: 'info',
}

// Priority levels
export const PRIORITY = {
  HIGH: 'high',
  MEDIUM: 'medium',
  LOW: 'low',
}

// Priority order for sorting
export const PRIORITY_ORDER = {
  [PRIORITY.HIGH]: 0,
  [PRIORITY.MEDIUM]: 1,
  [PRIORITY.LOW]: 2,
}

// Project categories
export const PROJECT_CATEGORIES = {
  DEVELOPMENT: 'Development',
  DESIGN: 'Design',
  INFRASTRUCTURE: 'Infrastructure',
}

// User roles
export const USER_ROLES = {
  ADMIN: 'Admin',
  USER: 'User',
  VIEWER: 'Viewer',
}

// Time ranges for analytics
export const TIME_RANGES = {
  '7D': '7 Days',
  '30D': '30 Days',
  '90D': '90 Days',
  '12M': '12 Months',
}

// Sort options
export const SORT_OPTIONS = {
  NAME: 'name',
  PROGRESS: 'progress',
  DUE_DATE: 'dueDate',
  PRIORITY: 'priority',
  BUDGET: 'budget',
}

// Filter options
export const FILTER_OPTIONS = {
  ALL: 'all',
  ACTIVE: 'active',
  COMPLETED: 'completed',
  AT_RISK: 'at-risk',
}

// Notification types
export const NOTIFICATION_TYPES = {
  EMAIL_SUMMARY: 'emailSummary',
  PUSH_NOTIFICATIONS: 'pushNotifications',
  PROJECT_UPDATES: 'projectUpdates',
  BILLING_ALERTS: 'billingAlerts',
  TEAM_ACTIVITY: 'teamActivity',
  MARKETING_EMAILS: 'marketingEmails',
}

// Security settings
export const SECURITY_SETTINGS = {
  TWO_FACTOR_AUTH: 'twoFactorAuth',
  NEW_DEVICE_ALERTS: 'newDeviceAlerts',
}

// API endpoints (for future use)
export const API_ENDPOINTS = {
  PROJECTS: '/api/projects',
  TEAM: '/api/team',
  ANALYTICS: '/api/analytics',
  BILLING: '/api/billing',
  SETTINGS: '/api/settings',
}

// Local storage keys
export const STORAGE_KEYS = {
  THEME: 'command-center-theme',
  SIDEBAR_STATE: 'command-center-sidebar',
  USER_PREFERENCES: 'command-center-preferences',
}

// Animation durations
export const ANIMATION = {
  FAST: 150,
  NORMAL: 200,
  SLOW: 300,
}

// Pagination
export const PAGINATION = {
  DEFAULT_PAGE_SIZE: 10,
  PAGE_SIZE_OPTIONS: [10, 25, 50, 100],
}

// File upload
export const FILE_UPLOAD = {
  MAX_SIZE_MB: 10,
  ALLOWED_TYPES: ['image/jpeg', 'image/png', 'image/gif', 'application/pdf'],
}

// Chart colors
export const CHART_COLORS = {
  PRIMARY: '#7c3aed',
  SUCCESS: '#22c55e',
  WARNING: '#f59e0b',
  ERROR: '#ef4444',
  INFO: '#3b82f6',
  CYAN: '#22d3ee',
}

// Traffic sources
export const TRAFFIC_SOURCES = [
  { name: 'Organic Search', color: CHART_COLORS.PRIMARY },
  { name: 'Direct', color: CHART_COLORS.SUCCESS },
  { name: 'Social Media', color: CHART_COLORS.INFO },
  { name: 'Referral', color: CHART_COLORS.WARNING },
  { name: 'Email', color: CHART_COLORS.ERROR },
]

// Keyboard shortcuts
export const KEYBOARD_SHORTCUTS = {
  SAVE: 'ctrl+s',
  SEARCH: 'ctrl+k',
  NEW_PROJECT: 'ctrl+n',
  TOGGLE_SIDEBAR: 'ctrl+b',
  GO_TO_DASHBOARD: 'ctrl+1',
  GO_TO_ANALYTICS: 'ctrl+2',
  GO_TO_PROJECTS: 'ctrl+3',
  GO_TO_TEAM: 'ctrl+4',
  GO_TO_BILLING: 'ctrl+5',
  GO_TO_SETTINGS: 'ctrl+6',
}

// Error messages
export const ERROR_MESSAGES = {
  GENERIC: 'An error occurred. Please try again.',
  NETWORK: 'Network error. Please check your connection.',
  UNAUTHORIZED: 'You are not authorized to perform this action.',
  NOT_FOUND: 'The requested resource was not found.',
  VALIDATION: 'Please check your input and try again.',
}

// Success messages
export const SUCCESS_MESSAGES = {
  SAVED: 'Changes saved successfully.',
  CREATED: 'Created successfully.',
  UPDATED: 'Updated successfully.',
  DELETED: 'Deleted successfully.',
  SENT: 'Sent successfully.',
}
