import '@testing-library/jest-dom'

// Mock window.matchMedia
Object.defineProperty(window, 'matchMedia', {
  writable: true,
  // eslint-disable-next-line no-undef
  value: vi.fn().mockImplementation((query) => ({
    matches: false,
    media: query,
    onchange: null,
    // eslint-disable-next-line no-undef
    addListener: vi.fn(),
    // eslint-disable-next-line no-undef
    removeListener: vi.fn(),
    // eslint-disable-next-line no-undef
    addEventListener: vi.fn(),
    // eslint-disable-next-line no-undef
    removeEventListener: vi.fn(),
    // eslint-disable-next-line no-undef
    dispatchEvent: vi.fn(),
  })),
})

// Mock IntersectionObserver
class IntersectionObserverMock {
  constructor() {
    // eslint-disable-next-line no-undef
    this.observe = vi.fn()
    // eslint-disable-next-line no-undef
    this.disconnect = vi.fn()
    // eslint-disable-next-line no-undef
    this.unobserve = vi.fn()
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
    // eslint-disable-next-line no-undef
    this.observe = vi.fn()
    // eslint-disable-next-line no-undef
    this.disconnect = vi.fn()
    // eslint-disable-next-line no-undef
    this.unobserve = vi.fn()
  }
}

Object.defineProperty(window, 'ResizeObserver', {
  writable: true,
  configurable: true,
  value: ResizeObserverMock,
})

// Mock scrollTo
// eslint-disable-next-line no-undef
window.scrollTo = vi.fn()

// Mock localStorage
const localStorageMock = {
  // eslint-disable-next-line no-undef
  getItem: vi.fn(),
  // eslint-disable-next-line no-undef
  setItem: vi.fn(),
  // eslint-disable-next-line no-undef
  removeItem: vi.fn(),
  // eslint-disable-next-line no-undef
  clear: vi.fn(),
}
Object.defineProperty(window, 'localStorage', {
  value: localStorageMock,
})

// Mock sessionStorage
const sessionStorageMock = {
  // eslint-disable-next-line no-undef
  getItem: vi.fn(),
  // eslint-disable-next-line no-undef
  setItem: vi.fn(),
  // eslint-disable-next-line no-undef
  removeItem: vi.fn(),
  // eslint-disable-next-line no-undef
  clear: vi.fn(),
}
Object.defineProperty(window, 'sessionStorage', {
  value: sessionStorageMock,
})

// Suppress console errors in tests
const originalError = console.error
// eslint-disable-next-line no-undef
beforeAll(() => {
  console.error = (...args) => {
    if (
      typeof args[0] === 'string' &&
      args[0].includes('Warning: ReactDOM.render is no longer supported')
    ) {
      return
    }
    originalError.call(console, ...args)
  }
})

// eslint-disable-next-line no-undef
afterAll(() => {
  console.error = originalError
})
