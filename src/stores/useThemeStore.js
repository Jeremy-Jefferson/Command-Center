import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useThemeStore = create(
  persist(
    (set, get) => ({
      // Theme state
      theme: 'dark', // 'dark', 'light', 'system'
      systemTheme: 'dark',

      // Actions
      setTheme: (theme) => {
        set({ theme })
        applyTheme(theme)
      },

      toggleTheme: () => {
        const current = get().theme
        const newTheme = current === 'dark' ? 'light' : 'dark'
        set({ theme: newTheme })
        applyTheme(newTheme)
      },

      // Initialize theme
      initTheme: () => {
        const { theme } = get()
        applyTheme(theme)

        // Listen for system theme changes
        if (theme === 'system') {
          const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
          const handleChange = (e) => {
            set({ systemTheme: e.matches ? 'dark' : 'light' })
            applyTheme('system')
          }
          mediaQuery.addEventListener('change', handleChange)
          return () => mediaQuery.removeEventListener('change', handleChange)
        }
      },

      // Get effective theme
      getEffectiveTheme: () => {
        const { theme, systemTheme } = get()
        return theme === 'system' ? systemTheme : theme
      },
    }),
    {
      name: 'command-center-theme',
      partialize: (state) => ({ theme: state.theme }),
    }
  )
)

// Apply theme to document
function applyTheme(theme) {
  const effectiveTheme = theme === 'system'
    ? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
    : theme

  document.documentElement.setAttribute('data-theme', effectiveTheme)
  document.documentElement.classList.remove('light', 'dark')
  document.documentElement.classList.add(effectiveTheme)

  // Update meta theme-color
  const metaThemeColor = document.querySelector('meta[name="theme-color"]')
  if (metaThemeColor) {
    metaThemeColor.setAttribute('content', effectiveTheme === 'dark' ? '#09090b' : '#ffffff')
  }
}

// Theme colors
export const themeColors = {
  dark: {
    bg: {
      primary: '#09090b',
      secondary: '#0f0f12',
      tertiary: '#16161a',
      elevated: '#1c1c21',
      overlay: '#232329',
    },
    text: {
      primary: '#fafafa',
      secondary: '#a1a1aa',
      tertiary: '#71717a',
      muted: '#52525b',
    },
    border: {
      subtle: 'rgba(255, 255, 255, 0.06)',
      default: 'rgba(255, 255, 255, 0.1)',
      strong: 'rgba(255, 255, 255, 0.15)',
    },
    accent: {
      primary: '#7c3aed',
      hover: '#8b5cf6',
      muted: '#6d28d9',
      subtle: 'rgba(124, 58, 237, 0.15)',
    },
    status: {
      success: '#22c55e',
      warning: '#f59e0b',
      error: '#ef4444',
      info: '#3b82f6',
    },
  },
  light: {
    bg: {
      primary: '#ffffff',
      secondary: '#f8fafc',
      tertiary: '#f1f5f9',
      elevated: '#e2e8f0',
      overlay: '#cbd5e1',
    },
    text: {
      primary: '#0f172a',
      secondary: '#475569',
      tertiary: '#64748b',
      muted: '#94a3b8',
    },
    border: {
      subtle: 'rgba(0, 0, 0, 0.06)',
      default: 'rgba(0, 0, 0, 0.1)',
      strong: 'rgba(0, 0, 0, 0.15)',
    },
    accent: {
      primary: '#7c3aed',
      hover: '#8b5cf6',
      muted: '#6d28d9',
      subtle: 'rgba(124, 58, 237, 0.15)',
    },
    status: {
      success: '#16a34a',
      warning: '#d97706',
      error: '#dc2626',
      info: '#2563eb',
    },
  },
}

// Get current theme colors
export function getCurrentThemeColors() {
  const { getEffectiveTheme } = useThemeStore.getState()
  const theme = getEffectiveTheme()
  return themeColors[theme]
}
