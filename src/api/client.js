// API client with retry logic and error handling

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api'

class ApiClient {
  constructor(baseURL = API_BASE_URL) {
    this.baseURL = baseURL
    this.defaultHeaders = {
      'Content-Type': 'application/json',
    }
    this.interceptors = {
      request: [],
      response: [],
    }
  }

  // Add request interceptor
  addRequestInterceptor(interceptor) {
    this.interceptors.request.push(interceptor)
  }

  // Add response interceptor
  addResponseInterceptor(interceptor) {
    this.interceptors.response.push(interceptor)
  }

  // Apply request interceptors
  async applyRequestInterceptors(config) {
    let modifiedConfig = { ...config }
    for (const interceptor of this.interceptors.request) {
      modifiedConfig = await interceptor(modifiedConfig)
    }
    return modifiedConfig
  }

  // Apply response interceptors
  async applyResponseInterceptors(response) {
    let modifiedResponse = response
    for (const interceptor of this.interceptors.response) {
      modifiedResponse = await interceptor(modifiedResponse)
    }
    return modifiedResponse
  }

  // Make request with retry logic
  async request(endpoint, options = {}) {
    const {
      method = 'GET',
      body,
      headers = {},
      retries = 3,
      retryDelay = 1000,
      timeout = 30000,
      ...restOptions
    } = options

    let config = {
      method,
      headers: { ...this.defaultHeaders, ...headers },
      ...restOptions,
    }

    if (body) {
      config.body = JSON.stringify(body)
    }

    // Apply request interceptors
    config = await this.applyRequestInterceptors(config)

    let lastError
    for (let attempt = 0; attempt <= retries; attempt++) {
      try {
        const controller = new AbortController()
        const timeoutId = setTimeout(() => controller.abort(), timeout)

        const response = await fetch(`${this.baseURL}${endpoint}`, {
          ...config,
          signal: controller.signal,
        })

        clearTimeout(timeoutId)

        // Apply response interceptors
        const modifiedResponse = await this.applyResponseInterceptors(response)

        if (!modifiedResponse.ok) {
          const error = new Error(`HTTP ${modifiedResponse.status}: ${modifiedResponse.statusText}`)
          error.status = modifiedResponse.status
          error.response = modifiedResponse
          throw error
        }

        const data = await modifiedResponse.json()
        return { data, response: modifiedResponse }
      } catch (error) {
        lastError = error

        // Don't retry on client errors (4xx)
        if (error.status >= 400 && error.status < 500) {
          throw error
        }

        // Retry on server errors (5xx) or network errors
        if (attempt < retries) {
          await new Promise((resolve) => setTimeout(resolve, retryDelay * (attempt + 1)))
        }
      }
    }

    throw lastError
  }

  // GET request
  get(endpoint, options = {}) {
    return this.request(endpoint, { ...options, method: 'GET' })
  }

  // POST request
  post(endpoint, body, options = {}) {
    return this.request(endpoint, { ...options, method: 'POST', body })
  }

  // PUT request
  put(endpoint, body, options = {}) {
    return this.request(endpoint, { ...options, method: 'PUT', body })
  }

  // PATCH request
  patch(endpoint, body, options = {}) {
    return this.request(endpoint, { ...options, method: 'PATCH', body })
  }

  // DELETE request
  delete(endpoint, options = {}) {
    return this.request(endpoint, { ...options, method: 'DELETE' })
  }
}

export const apiClient = new ApiClient()

// Add auth interceptor
apiClient.addRequestInterceptor((config) => {
  const token = localStorage.getItem('authToken')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Add error interceptor
apiClient.addResponseInterceptor((response) => {
  if (response.status === 401) {
    // Handle unauthorized
    localStorage.removeItem('authToken')
    window.location.href = '/login'
  }
  return response
})

// API endpoints
export const api = {
  // Projects
  projects: {
    getAll: () => apiClient.get('/projects'),
    getById: (id) => apiClient.get(`/projects/${id}`),
    create: (data) => apiClient.post('/projects', data),
    update: (id, data) => apiClient.put(`/projects/${id}`, data),
    delete: (id) => apiClient.delete(`/projects/${id}`),
  },

  // Team
  team: {
    getAll: () => apiClient.get('/team'),
    getById: (id) => apiClient.get(`/team/${id}`),
    create: (data) => apiClient.post('/team', data),
    update: (id, data) => apiClient.put(`/team/${id}`, data),
    delete: (id) => apiClient.delete(`/team/${id}`),
  },

  // Analytics
  analytics: {
    get: (params) => apiClient.get('/analytics', { params }),
    getRevenue: () => apiClient.get('/analytics/revenue'),
    getUsers: () => apiClient.get('/analytics/users'),
    getTraffic: () => apiClient.get('/analytics/traffic'),
  },

  // Billing
  billing: {
    getOverview: () => apiClient.get('/billing/overview'),
    getInvoices: () => apiClient.get('/billing/invoices'),
    updatePayment: (data) => apiClient.put('/billing/payment', data),
  },

  // Settings
  settings: {
    get: () => apiClient.get('/settings'),
    update: (data) => apiClient.put('/settings', data),
  },

  // Auth
  auth: {
    login: (credentials) => apiClient.post('/auth/login', credentials),
    logout: () => apiClient.post('/auth/logout'),
    register: (data) => apiClient.post('/auth/register', data),
    refreshToken: () => apiClient.post('/auth/refresh'),
  },
}

export default apiClient
