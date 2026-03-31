// Validation rules
export const validators = {
  required: (value) => {
    if (value === null || value === undefined || value === '') {
      return 'This field is required'
    }
    return null
  },

  email: (value) => {
    if (!value) return null
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(value)) {
      return 'Please enter a valid email address'
    }
    return null
  },

  minLength: (min) => (value) => {
    if (!value) return null
    if (value.length < min) {
      return `Must be at least ${min} characters`
    }
    return null
  },

  maxLength: (max) => (value) => {
    if (!value) return null
    if (value.length > max) {
      return `Must be no more than ${max} characters`
    }
    return null
  },

  min: (min) => (value) => {
    if (value === null || value === undefined || value === '') return null
    if (Number(value) < min) {
      return `Must be at least ${min}`
    }
    return null
  },

  max: (max) => (value) => {
    if (value === null || value === undefined || value === '') return null
    if (Number(value) > max) {
      return `Must be no more than ${max}`
    }
    return null
  },

  pattern: (regex, message) => (value) => {
    if (!value) return null
    if (!regex.test(value)) {
      return message || 'Invalid format'
    }
    return null
  },

  url: (value) => {
    if (!value) return null
    try {
      new URL(value)
      return null
    } catch {
      return 'Please enter a valid URL'
    }
  },

  phone: (value) => {
    if (!value) return null
    const phoneRegex = /^[\d\s\-+()]+$/
    if (!phoneRegex.test(value)) {
      return 'Please enter a valid phone number'
    }
    return null
  },

  password: (value) => {
    if (!value) return null
    const errors = []
    if (value.length < 8) {
      errors.push('at least 8 characters')
    }
    if (!/[A-Z]/.test(value)) {
      errors.push('one uppercase letter')
    }
    if (!/[a-z]/.test(value)) {
      errors.push('one lowercase letter')
    }
    if (!/[0-9]/.test(value)) {
      errors.push('one number')
    }
    if (errors.length > 0) {
      return `Password must contain ${errors.join(', ')}`
    }
    return null
  },

  match: (fieldName, fieldLabel) => (value, allValues) => {
    if (!value) return null
    if (value !== allValues[fieldName]) {
      return `Must match ${fieldLabel}`
    }
    return null
  },

  unique: (existingValues, message) => (value) => {
    if (!value) return null
    if (existingValues.includes(value)) {
      return message || 'This value already exists'
    }
    return null
  },
}

// Validate a single field
export function validateField(value, rules) {
  for (const rule of rules) {
    const error = rule(value)
    if (error) {
      return error
    }
  }
  return null
}

// Validate all fields in a form
export function validateForm(values, validationRules) {
  const errors = {}
  let isValid = true

  for (const [field, rules] of Object.entries(validationRules)) {
    const error = validateField(values[field], rules)
    if (error) {
      errors[field] = error
      isValid = false
    }
  }

  return { isValid, errors }
}

// Debounce function for validation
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

// Create a validation hook
export function createValidator(validationRules) {
  return (values) => validateForm(values, validationRules)
}
