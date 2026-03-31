/**
 * API Client Utilities
 * Provides comprehensive API client with interceptors, error handling,
 * retry logic, request cancellation, rate limiting, and caching.
 */

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';
const DEFAULT_TIMEOUT = 30000;
const MAX_RETRIES = 3;
const RETRY_DELAY = 1000;

let requestInterceptors = [];
let responseInterceptors = [];
let requestQueue = [];
let isRateLimited = false;
let rateLimitResetTime = null;

/**
 * Request Interceptor
 * @param {Function} interceptor - Interceptor function
 */
export function addRequestInterceptor(interceptor) {
  requestInterceptors.push(interceptor);
  return () => {
    requestInterceptors = requestInterceptors.filter((i) => i !== interceptor);
  };
}

/**
 * Response Interceptor
 * @param {Function} interceptor - Interceptor function
 */
export function addResponseInterceptor(interceptor) {
  responseInterceptors.push(interceptor);
  return () => {
    responseInterceptors = responseInterceptors.filter((i) => i !== interceptor);
  };
}

/**
 * Apply request interceptors
 * @param {Object} config - Request configuration
 * @returns {Object} Modified configuration
 */
async function applyRequestInterceptors(config) {
  let modifiedConfig = { ...config };
  for (const interceptor of requestInterceptors) {
    modifiedConfig = await interceptor(modifiedConfig);
  }
  return modifiedConfig;
}

/**
 * Apply response interceptors
 * @param {Response} response - Fetch response
 * @param {Object} config - Request configuration
 * @returns {Response} Modified response
 */
async function applyResponseInterceptors(response, config) {
  let modifiedResponse = response;
  for (const interceptor of responseInterceptors) {
    modifiedResponse = await interceptor(modifiedResponse, config);
  }
  return modifiedResponse;
}

/**
 * Create abort controller with timeout
 * @param {number} timeout - Timeout in milliseconds
 * @returns {Object} AbortController and timeout ID
 */
function createAbortController(timeout = DEFAULT_TIMEOUT) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), timeout);
  return { controller, timeoutId };
}

/**
 * Sleep for specified duration
 * @param {number} ms - Milliseconds to sleep
 * @returns {Promise<void>}
 */
function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Check if should retry request
 * @param {Error} error - Error object
 * @param {number} retryCount - Current retry count
 * @returns {boolean} True if should retry
 */
function shouldRetry(error, retryCount) {
  if (retryCount >= MAX_RETRIES) return false;
  if (error.name === 'AbortError') return false;
  if (error.status === 401 || error.status === 403) return false;
  return true;
}

/**
 * Calculate retry delay with exponential backoff
 * @param {number} retryCount - Current retry count
 * @returns {number} Delay in milliseconds
 */
function getRetryDelay(retryCount) {
  return RETRY_DELAY * Math.pow(2, retryCount);
}

/**
 * Handle rate limiting
 * @param {Response} response - Fetch response
 */
function handleRateLimit(response) {
  const resetTime = response.headers.get('X-RateLimit-Reset');
  if (resetTime) {
    isRateLimited = true;
    rateLimitResetTime = new Date(parseInt(resetTime) * 1000);
    setTimeout(() => {
      isRateLimited = false;
      rateLimitResetTime = null;
      processRequestQueue();
    }, rateLimitResetTime - Date.now());
  }
}

/**
 * Process queued requests
 */
async function processRequestQueue() {
  while (requestQueue.length > 0 && !isRateLimited) {
    const { config, resolve, reject } = requestQueue.shift();
    try {
      const response = await makeRequest(config);
      resolve(response);
    } catch (error) {
      reject(error);
    }
  }
}

/**
 * Make HTTP request
 * @param {Object} config - Request configuration
 * @returns {Promise<Response>} Fetch response
 */
async function makeRequest(config) {
  const { url, options, retryCount = 0 } = config;
  const { controller, timeoutId } = createAbortController(options.timeout);

  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    const modifiedResponse = await applyResponseInterceptors(response, config);

    if (response.status === 429) {
      handleRateLimit(response);
      if (isRateLimited) {
        return new Promise((resolve, reject) => {
          requestQueue.push({ config, resolve, reject });
        });
      }
    }

    if (!response.ok) {
      const error = new Error(`HTTP ${response.status}: ${response.statusText}`);
      error.status = response.status;
      error.response = modifiedResponse;
      throw error;
    }

    return modifiedResponse;
  } catch (error) {
    clearTimeout(timeoutId);

    if (shouldRetry(error, retryCount)) {
      await sleep(getRetryDelay(retryCount));
      return makeRequest({ ...config, retryCount: retryCount + 1 });
    }

    throw error;
  }
}

/**
 * Base API request
 * @param {string} endpoint - API endpoint
 * @param {Object} options - Request options
 * @returns {Promise<any>} Response data
 */
async function request(endpoint, options = {}) {
  const url = `${API_BASE_URL}${endpoint}`;
  const defaultOptions = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    timeout: DEFAULT_TIMEOUT,
    ...options,
  };

  let config = { url, options: defaultOptions };
  config = await applyRequestInterceptors(config);

  const response = await makeRequest(config);

  if (options.responseType === 'blob') {
    return response.blob();
  }

  if (options.responseType === 'text') {
    return response.text();
  }

  return response.json();
}

/**
 * GET request
 * @param {string} endpoint - API endpoint
 * @param {Object} options - Request options
 * @returns {Promise<any>} Response data
 */
export function apiGet(endpoint, options = {}) {
  return request(endpoint, { ...options, method: 'GET' });
}

/**
 * POST request
 * @param {string} endpoint - API endpoint
 * @param {any} data - Request body
 * @param {Object} options - Request options
 * @returns {Promise<any>} Response data
 */
export function apiPost(endpoint, data, options = {}) {
  return request(endpoint, {
    ...options,
    method: 'POST',
    body: JSON.stringify(data),
  });
}

/**
 * PUT request
 * @param {string} endpoint - API endpoint
 * @param {any} data - Request body
 * @param {Object} options - Request options
 * @returns {Promise<any>} Response data
 */
export function apiPut(endpoint, data, options = {}) {
  return request(endpoint, {
    ...options,
    method: 'PUT',
    body: JSON.stringify(data),
  });
}

/**
 * PATCH request
 * @param {string} endpoint - API endpoint
 * @param {any} data - Request body
 * @param {Object} options - Request options
 * @returns {Promise<any>} Response data
 */
export function apiPatch(endpoint, data, options = {}) {
  return request(endpoint, {
    ...options,
    method: 'PATCH',
    body: JSON.stringify(data),
  });
}

/**
 * DELETE request
 * @param {string} endpoint - API endpoint
 * @param {Object} options - Request options
 * @returns {Promise<any>} Response data
 */
export function apiDelete(endpoint, options = {}) {
  return request(endpoint, { ...options, method: 'DELETE' });
}

/**
 * Upload file
 * @param {string} endpoint - API endpoint
 * @param {File} file - File to upload
 * @param {Object} options - Request options
 * @returns {Promise<any>} Response data
 */
export function apiUpload(endpoint, file, options = {}) {
  const formData = new FormData();
  formData.append('file', file);

  return request(endpoint, {
    ...options,
    method: 'POST',
    body: formData,
    headers: {
      ...options.headers,
      // Don't set Content-Type, let browser set it with boundary
    },
  });
}

/**
 * Download file
 * @param {string} endpoint - API endpoint
 * @param {string} filename - Downloaded filename
 * @param {Object} options - Request options
 * @returns {Promise<void>}
 */
export async function apiDownload(endpoint, filename, options = {}) {
  const response = await request(endpoint, {
    ...options,
    method: 'GET',
    responseType: 'blob',
  });

  const url = window.URL.createObjectURL(response);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.URL.revokeObjectURL(url);
}

/**
 * Request cancellation
 */
export const cancellation = {
  pendingRequests: new Map(),

  /**
   * Create cancellable request
   * @param {string} requestId - Request identifier
   * @returns {Object} Controller and token
   */
  create(requestId) {
    const controller = new AbortController();
    this.pendingRequests.set(requestId, controller);
    return {
      signal: controller.signal,
      cancel: () => this.cancel(requestId),
    };
  },

  /**
   * Cancel request
   * @param {string} requestId - Request identifier
   */
  cancel(requestId) {
    const controller = this.pendingRequests.get(requestId);
    if (controller) {
      controller.abort();
      this.pendingRequests.delete(requestId);
    }
  },

  /**
   * Cancel all pending requests
   */
  cancelAll() {
    this.pendingRequests.forEach((controller) => controller.abort());
    this.pendingRequests.clear();
  },
};

/**
 * API Cache
 */
export const apiCache = {
  cache: new Map(),

  /**
   * Get cached response
   * @param {string} key - Cache key
   * @returns {any} Cached data or null
   */
  get(key) {
    const item = this.cache.get(key);
    if (!item) return null;
    if (Date.now() > item.expiry) {
      this.cache.delete(key);
      return null;
    }
    return item.data;
  },

  /**
   * Set cached response
   * @param {string} key - Cache key
   * @param {any} data - Data to cache
   * @param {number} ttl - Time to live in milliseconds
   */
  set(key, data, ttl = 300000) {
    this.cache.set(key, {
      data,
      expiry: Date.now() + ttl,
    });
  },

  /**
   * Remove cached response
   * @param {string} key - Cache key
   */
  remove(key) {
    this.cache.delete(key);
  },

  /**
   * Clear all cache
   */
  clear() {
    this.cache.clear();
  },

  /**
   * Generate cache key from request
   * @param {string} endpoint - API endpoint
   * @param {Object} options - Request options
   * @returns {string} Cache key
   */
  generateKey(endpoint, options = {}) {
    return `${options.method || 'GET'}:${endpoint}:${JSON.stringify(options)}`;
  },
};

/**
 * Batch requests
 * @param {Array} requests - Array of request configurations
 * @returns {Promise<Array>} Array of responses
 */
export async function batchRequests(requests) {
  return Promise.all(
    requests.map(({ endpoint, options }) => request(endpoint, options))
  );
}

/**
 * Create API instance with custom configuration
 * @param {Object} config - Custom configuration
 * @returns {Object} API instance
 */
export function createApiInstance(config = {}) {
  const baseUrl = config.baseUrl || API_BASE_URL;

  return {
    get: (endpoint, options) => apiGet(`${baseUrl}${endpoint}`, options),
    post: (endpoint, data, options) => apiPost(`${baseUrl}${endpoint}`, data, options),
    put: (endpoint, data, options) => apiPut(`${baseUrl}${endpoint}`, data, options),
    patch: (endpoint, data, options) => apiPatch(`${baseUrl}${endpoint}`, data, options),
    delete: (endpoint, options) => apiDelete(`${baseUrl}${endpoint}`, options),
    upload: (endpoint, file, options) => apiUpload(`${baseUrl}${endpoint}`, file, options),
    download: (endpoint, filename, options) => apiDownload(`${baseUrl}${endpoint}`, filename, options),
  };
}

export default {
  apiGet,
  apiPost,
  apiPut,
  apiPatch,
  apiDelete,
  apiUpload,
  apiDownload,
  addRequestInterceptor,
  addResponseInterceptor,
  cancellation,
  apiCache,
  batchRequests,
  createApiInstance,
};
