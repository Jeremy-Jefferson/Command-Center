/**
 * Form Utilities
 * Provides form validation, state management, auto-save functionality,
 * form serialization, error handling, input masking, and file upload utilities.
 */

/**
 * Form Validation
 */
export const validation = {
  /**
   * Validate email format
   * @param {string} email - Email to validate
   * @returns {boolean} True if valid
   */
  isEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  },

  /**
   * Validate phone number
   * @param {string} phone - Phone number to validate
   * @returns {boolean} True if valid
   */
  isPhone(phone) {
    const re = /^[\d\s\-+()]{10,}$/;
    return re.test(phone);
  },

  /**
   * Validate URL
   * @param {string} url - URL to validate
   * @returns {boolean} True if valid
   */
  isURL(url) {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  },

  /**
   * Validate password strength
   * @param {string} password - Password to validate
   * @returns {Object} Validation result
   */
  passwordStrength(password) {
    const result = {
      score: 0,
      feedback: [],
    };

    if (password.length >= 8) result.score++;
    else result.feedback.push('Password must be at least 8 characters');

    if (/[a-z]/.test(password)) result.score++;
    else result.feedback.push('Add lowercase letters');

    if (/[A-Z]/.test(password)) result.score++;
    else result.feedback.push('Add uppercase letters');

    if (/[0-9]/.test(password)) result.score++;
    else result.feedback.push('Add numbers');

    if (/[^a-zA-Z0-9]/.test(password)) result.score++;
    else result.feedback.push('Add special characters');

    return result;
  },

  /**
   * Validate required field
   * @param {any} value - Value to validate
   * @returns {boolean} True if not empty
   */
  isRequired(value) {
    if (value === null || value === undefined) return false;
    if (typeof value === 'string') return value.trim().length > 0;
    if (Array.isArray(value)) return value.length > 0;
    return true;
  },

  /**
   * Validate minimum length
   * @param {string} value - Value to validate
   * @param {number} min - Minimum length
   * @returns {boolean} True if valid
   */
  minLength(value, min) {
    return value.length >= min;
  },

  /**
   * Validate maximum length
   * @param {string} value - Value to validate
   * @param {number} max - Maximum length
   * @returns {boolean} True if valid
   */
  maxLength(value, max) {
    return value.length <= max;
  },

  /**
   * Validate number range
   * @param {number} value - Value to validate
   * @param {number} min - Minimum value
   * @param {number} max - Maximum value
   * @returns {boolean} True if valid
   */
  inRange(value, min, max) {
    return value >= min && value <= max;
  },

  /**
   * Validate pattern
   * @param {string} value - Value to validate
   * @param {RegExp} pattern - Pattern to match
   * @returns {boolean} True if valid
   */
  matchesPattern(value, pattern) {
    return pattern.test(value);
  },
};

/**
 * Form State Management
 */
export const formState = {
  /**
   * Create form state
   * @param {Object} initialValues - Initial form values
   * @returns {Object} Form state
   */
  create(initialValues = {}) {
    return {
      values: { ...initialValues },
      errors: {},
      touched: {},
      isSubmitting: false,
      isDirty: false,
    };
  },

  /**
   * Set form value
   * @param {Object} state - Current state
   * @param {string} field - Field name
   * @param {any} value - Field value
   * @returns {Object} New state
   */
  setValue(state, field, value) {
    return {
      ...state,
      values: { ...state.values, [field]: value },
      isDirty: true,
    };
  },

  /**
   * Set form error
   * @param {Object} state - Current state
   * @param {string} field - Field name
   * @param {string} error - Error message
   * @returns {Object} New state
   */
  setError(state, field, error) {
    return {
      ...state,
      errors: { ...state.errors, [field]: error },
    };
  },

  /**
   * Clear form error
   * @param {Object} state - Current state
   * @param {string} field - Field name
   * @returns {Object} New state
   */
  clearError(state, field) {
    const { [field]: _, ...errors } = state.errors;
    return { ...state, errors };
  },

  /**
   * Set field touched
   * @param {Object} state - Current state
   * @param {string} field - Field name
   * @returns {Object} New state
   */
  setTouched(state, field) {
    return {
      ...state,
      touched: { ...state.touched, [field]: true },
    };
  },

  /**
   * Reset form
   * @param {Object} state - Current state
   * @param {Object} initialValues - Initial values
   * @returns {Object} New state
   */
  reset(state, initialValues) {
    return {
      values: { ...initialValues },
      errors: {},
      touched: {},
      isSubmitting: false,
      isDirty: false,
    };
  },
};

/**
 * Auto-save Functionality
 */
export const autoSave = {
  timers: {},

  /**
   * Start auto-save
   * @param {string} key - Save key
   * @param {Function} saveFn - Save function
   * @param {number} delay - Delay in milliseconds
   */
  start(key, saveFn, delay = 1000) {
    this.stop(key);
    this.timers[key] = setTimeout(() => {
      saveFn();
      delete this.timers[key];
    }, delay);
  },

  /**
   * Stop auto-save
   * @param {string} key - Save key
   */
  stop(key) {
    if (this.timers[key]) {
      clearTimeout(this.timers[key]);
      delete this.timers[key];
    }
  },

  /**
   * Stop all auto-saves
   */
  stopAll() {
    Object.keys(this.timers).forEach((key) => this.stop(key));
  },
};

/**
 * Form Serialization
 */
export const serialization = {
  /**
   * Serialize form to object
   * @param {HTMLFormElement} form - Form element
   * @returns {Object} Form data
   */
  toObject(form) {
    const formData = new FormData(form);
    const data = {};

    for (const [key, value] of formData.entries()) {
      if (data[key]) {
        if (Array.isArray(data[key])) {
          data[key].push(value);
        } else {
          data[key] = [data[key], value];
        }
      } else {
        data[key] = value;
      }
    }

    return data;
  },

  /**
   * Serialize form to JSON
   * @param {HTMLFormElement} form - Form element
   * @returns {string} JSON string
   */
  toJSON(form) {
    return JSON.stringify(this.toObject(form));
  },

  /**
   * Serialize form to URL encoded
   * @param {HTMLFormElement} form - Form element
   * @returns {string} URL encoded string
   */
  toURLEncoded(form) {
    const data = this.toObject(form);
    return Object.entries(data)
      .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(value)}`)
      .join('&');
  },

  /**
   * Populate form from object
   * @param {HTMLFormElement} form - Form element
   * @param {Object} data - Data to populate
   */
  fromObject(form, data) {
    Object.entries(data).forEach(([key, value]) => {
      const field = form.elements[key];
      if (field) {
        if (field.type === 'checkbox') {
          field.checked = value;
        } else if (field.type === 'radio') {
          const radio = form.querySelector(`input[name="${key}"][value="${value}"]`);
          if (radio) radio.checked = true;
        } else {
          field.value = value;
        }
      }
    });
  },
};

/**
 * Input Masking
 */
export const masking = {
  /**
   * Apply phone mask
   * @param {string} value - Input value
   * @returns {string} Masked value
   */
  phone(value) {
    const cleaned = value.replace(/\D/g, '');
    const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);
    if (match) {
      return `(${match[1]}) ${match[2]}-${match[3]}`;
    }
    return value;
  },

  /**
   * Apply credit card mask
   * @param {string} value - Input value
   * @returns {string} Masked value
   */
  creditCard(value) {
    const cleaned = value.replace(/\D/g, '');
    const match = cleaned.match(/^(\d{4})(\d{4})(\d{4})(\d{4})$/);
    if (match) {
      return `${match[1]} ${match[2]} ${match[3]} ${match[4]}`;
    }
    return value;
  },

  /**
   * Apply date mask
   * @param {string} value - Input value
   * @returns {string} Masked value
   */
  date(value) {
    const cleaned = value.replace(/\D/g, '');
    const match = cleaned.match(/^(\d{2})(\d{2})(\d{4})$/);
    if (match) {
      return `${match[1]}/${match[2]}/${match[3]}`;
    }
    return value;
  },

  /**
   * Apply currency mask
   * @param {string} value - Input value
   * @returns {string} Masked value
   */
  currency(value) {
    const number = parseFloat(value.replace(/[^0-9.-]+/g, ''));
    if (isNaN(number)) return value;
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(number);
  },

  /**
   * Create custom mask
   * @param {string} pattern - Mask pattern
   * @returns {Function} Mask function
   */
  create(pattern) {
    return (value) => {
      let result = '';
      let valueIndex = 0;

      for (let i = 0; i < pattern.length && valueIndex < value.length; i++) {
        if (pattern[i] === '9') {
          if (/\d/.test(value[valueIndex])) {
            result += value[valueIndex];
            valueIndex++;
          }
        } else if (pattern[i] === 'A') {
          if (/[a-zA-Z]/.test(value[valueIndex])) {
            result += value[valueIndex];
            valueIndex++;
          }
        } else if (pattern[i] === '*') {
          result += value[valueIndex];
          valueIndex++;
        } else {
          result += pattern[i];
        }
      }

      return result;
    };
  },
};

/**
 * File Upload Utilities
 */
export const fileUpload = {
  /**
   * Validate file
   * @param {File} file - File to validate
   * @param {Object} options - Validation options
   * @returns {Object} Validation result
   */
  validate(file, options = {}) {
    const errors = [];

    if (options.maxSize && file.size > options.maxSize) {
      errors.push(`File size exceeds ${options.maxSize / 1024 / 1024}MB limit`);
    }

    if (options.allowedTypes && !options.allowedTypes.includes(file.type)) {
      errors.push(`File type ${file.type} is not allowed`);
    }

    if (options.allowedExtensions) {
      const ext = file.name.split('.').pop().toLowerCase();
      if (!options.allowedExtensions.includes(ext)) {
        errors.push(`File extension .${ext} is not allowed`);
      }
    }

    return {
      valid: errors.length === 0,
      errors,
    };
  },

  /**
   * Read file as data URL
   * @param {File} file - File to read
   * @returns {Promise<string>} Data URL
   */
  readAsDataURL(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  },

  /**
   * Read file as text
   * @param {File} file - File to read
   * @returns {Promise<string>} File text
   */
  readAsText(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsText(file);
    });
  },

  /**
   * Read file as array buffer
   * @param {File} file - File to read
   * @returns {Promise<ArrayBuffer>} Array buffer
   */
  readAsArrayBuffer(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsArrayBuffer(file);
    });
  },

  /**
   * Get file extension
   * @param {string} filename - File name
   * @returns {string} File extension
   */
  getExtension(filename) {
    return filename.split('.').pop().toLowerCase();
  },

  /**
   * Format file size
   * @param {number} bytes - File size in bytes
   * @returns {string} Formatted size
   */
  formatSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  },
};

/**
 * Form Error Handling
 */
export const errorHandling = {
  /**
   * Get error message
   * @param {Object} errors - Errors object
   * @param {string} field - Field name
   * @returns {string|null} Error message
   */
  getError(errors, field) {
    return errors[field] || null;
  },

  /**
   * Check if field has error
   * @param {Object} errors - Errors object
   * @param {string} field - Field name
   * @returns {boolean} True if has error
   */
  hasError(errors, field) {
    return !!errors[field];
  },

  /**
   * Check if form has any errors
   * @param {Object} errors - Errors object
   * @returns {boolean} True if has errors
   */
  hasErrors(errors) {
    return Object.keys(errors).length > 0;
  },

  /**
   * Clear all errors
   * @returns {Object} Empty errors object
   */
  clearErrors() {
    return {};
  },
};

export default {
  validation,
  formState,
  autoSave,
  serialization,
  masking,
  fileUpload,
  errorHandling,
};
