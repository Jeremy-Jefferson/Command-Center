import { describe, it, expect } from 'vitest'
import { validators, validateField, validateForm } from './validation'

describe('validators', () => {
  describe('required', () => {
    it('returns error for empty string', () => {
      expect(validators.required('')).toBe('This field is required')
    })

    it('returns error for null', () => {
      expect(validators.required(null)).toBe('This field is required')
    })

    it('returns error for undefined', () => {
      expect(validators.required(undefined)).toBe('This field is required')
    })

    it('returns null for valid value', () => {
      expect(validators.required('test')).toBeNull()
    })

    it('returns null for zero', () => {
      expect(validators.required(0)).toBeNull()
    })
  })

  describe('email', () => {
    it('returns error for invalid email', () => {
      expect(validators.email('invalid')).toBe('Please enter a valid email address')
    })

    it('returns error for email without @', () => {
      expect(validators.email('testexample.com')).toBe('Please enter a valid email address')
    })

    it('returns error for email without domain', () => {
      expect(validators.email('test@')).toBe('Please enter a valid email address')
    })

    it('returns null for valid email', () => {
      expect(validators.email('test@example.com')).toBeNull()
    })

    it('returns null for empty value', () => {
      expect(validators.email('')).toBeNull()
    })
  })

  describe('minLength', () => {
    it('returns error for string shorter than min', () => {
      expect(validators.minLength(5)('abc')).toBe('Must be at least 5 characters')
    })

    it('returns null for string equal to min', () => {
      expect(validators.minLength(5)('abcde')).toBeNull()
    })

    it('returns null for string longer than min', () => {
      expect(validators.minLength(5)('abcdef')).toBeNull()
    })

    it('returns null for empty value', () => {
      expect(validators.minLength(5)('')).toBeNull()
    })
  })

  describe('maxLength', () => {
    it('returns error for string longer than max', () => {
      expect(validators.maxLength(5)('abcdef')).toBe('Must be no more than 5 characters')
    })

    it('returns null for string equal to max', () => {
      expect(validators.maxLength(5)('abcde')).toBeNull()
    })

    it('returns null for string shorter than max', () => {
      expect(validators.maxLength(5)('abc')).toBeNull()
    })

    it('returns null for empty value', () => {
      expect(validators.maxLength(5)('')).toBeNull()
    })
  })

  describe('min', () => {
    it('returns error for value less than min', () => {
      expect(validators.min(5)(3)).toBe('Must be at least 5')
    })

    it('returns null for value equal to min', () => {
      expect(validators.min(5)(5)).toBeNull()
    })

    it('returns null for value greater than min', () => {
      expect(validators.min(5)(7)).toBeNull()
    })

    it('returns null for empty value', () => {
      expect(validators.min(5)('')).toBeNull()
    })
  })

  describe('max', () => {
    it('returns error for value greater than max', () => {
      expect(validators.max(5)(7)).toBe('Must be no more than 5')
    })

    it('returns null for value equal to max', () => {
      expect(validators.max(5)(5)).toBeNull()
    })

    it('returns null for value less than max', () => {
      expect(validators.max(5)(3)).toBeNull()
    })

    it('returns null for empty value', () => {
      expect(validators.max(5)('')).toBeNull()
    })
  })

  describe('pattern', () => {
    it('returns error for value not matching pattern', () => {
      expect(validators.pattern(/^[a-z]+$/, 'Only lowercase letters')('ABC')).toBe('Only lowercase letters')
    })

    it('returns null for value matching pattern', () => {
      expect(validators.pattern(/^[a-z]+$/)('abc')).toBeNull()
    })

    it('returns null for empty value', () => {
      expect(validators.pattern(/^[a-z]+$/)('')).toBeNull()
    })
  })

  describe('url', () => {
    it('returns error for invalid URL', () => {
      expect(validators.url('invalid')).toBe('Please enter a valid URL')
    })

    it('returns null for valid URL', () => {
      expect(validators.url('https://example.com')).toBeNull()
    })

    it('returns null for empty value', () => {
      expect(validators.url('')).toBeNull()
    })
  })

  describe('phone', () => {
    it('returns error for invalid phone', () => {
      expect(validators.phone('abc')).toBe('Please enter a valid phone number')
    })

    it('returns null for valid phone', () => {
      expect(validators.phone('+1234567890')).toBeNull()
    })

    it('returns null for empty value', () => {
      expect(validators.phone('')).toBeNull()
    })
  })

  describe('password', () => {
    it('returns error for password shorter than 8 characters', () => {
      expect(validators.password('Abc1')).toBe('Password must contain at least 8 characters')
    })

    it('returns error for password without uppercase', () => {
      expect(validators.password('abcdefgh1')).toBe('Password must contain one uppercase letter')
    })

    it('returns error for password without lowercase', () => {
      expect(validators.password('ABCDEFGH1')).toBe('Password must contain one lowercase letter')
    })

    it('returns error for password without number', () => {
      expect(validators.password('Abcdefgh')).toBe('Password must contain one number')
    })

    it('returns null for valid password', () => {
      expect(validators.password('Abcdef1g')).toBeNull()
    })

    it('returns null for empty value', () => {
      expect(validators.password('')).toBeNull()
    })
  })

  describe('match', () => {
    it('returns error when values do not match', () => {
      expect(validators.match('password', 'Password')('test', { password: 'test2' })).toBe('Must match Password')
    })

    it('returns null when values match', () => {
      expect(validators.match('password', 'Password')('test', { password: 'test' })).toBeNull()
    })

    it('returns null for empty value', () => {
      expect(validators.match('password', 'Password')('', { password: 'test' })).toBeNull()
    })
  })
})

describe('validateField', () => {
  it('returns first error when multiple rules fail', () => {
    const rules = [validators.required, validators.minLength(5)]
    expect(validateField('abc', rules)).toBe('Must be at least 5 characters')
  })

  it('returns null when all rules pass', () => {
    const rules = [validators.required, validators.minLength(5)]
    expect(validateField('abcde', rules)).toBeNull()
  })

  it('returns null for empty rules array', () => {
    expect(validateField('test', [])).toBeNull()
  })
})

describe('validateForm', () => {
  it('returns isValid true when all fields pass', () => {
    const values = { email: 'test@example.com', password: 'Abcdef1g' }
    const rules = {
      email: [validators.required, validators.email],
      password: [validators.required, validators.password],
    }
    const result = validateForm(values, rules)
    expect(result.isValid).toBe(true)
    expect(result.errors).toEqual({})
  })

  it('returns isValid false when fields fail', () => {
    const values = { email: 'invalid', password: 'abc' }
    const rules = {
      email: [validators.required, validators.email],
      password: [validators.required, validators.password],
    }
    const result = validateForm(values, rules)
    expect(result.isValid).toBe(false)
    expect(result.errors.email).toBe('Please enter a valid email address')
    expect(result.errors.password).toBe('Password must contain at least 8 characters')
  })

  it('returns errors only for failed fields', () => {
    const values = { email: 'test@example.com', password: 'abc' }
    const rules = {
      email: [validators.required, validators.email],
      password: [validators.required, validators.password],
    }
    const result = validateForm(values, rules)
    expect(result.isValid).toBe(false)
    expect(result.errors.email).toBeUndefined()
    expect(result.errors.password).toBeDefined()
  })
})
