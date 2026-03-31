import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useAuthStore = create(
  persist(
    (set, get) => ({
      // Auth state
      user: null,
      isAuthenticated: false,
      isLoading: false,
      error: null,

      // Actions
      login: async (email, password) => {
        set({ isLoading: true, error: null })
        try {
          // Simulate API call
          await new Promise((resolve) => setTimeout(resolve, 1000))

          // Mock validation
          if (email === 'john@company.com' && password === 'password') {
            const user = {
              id: '1',
              name: 'John Doe',
              email: 'john@company.com',
              role: 'Admin',
              avatar: 'JD',
              status: 'online',
            }
            set({ user, isAuthenticated: true, isLoading: false })
            return { success: true }
          } else {
            set({ error: 'Invalid email or password', isLoading: false })
            return { success: false, error: 'Invalid email or password' }
          }
        } catch {
          set({ error: 'Login failed', isLoading: false })
          return { success: false, error: 'Login failed' }
        }
      },

      logout: () => {
        set({ user: null, isAuthenticated: false, error: null })
      },

      register: async (userData) => {
        set({ isLoading: true, error: null })
        try {
          // Simulate API call
          await new Promise((resolve) => setTimeout(resolve, 1000))

          const user = {
            id: Date.now().toString(),
            name: userData.name,
            email: userData.email,
            role: 'User',
            avatar: userData.name.split(' ').map((n) => n[0]).join('').toUpperCase(),
            status: 'online',
          }

          set({ user, isAuthenticated: true, isLoading: false })
          return { success: true }
        } catch {
          set({ error: 'Registration failed', isLoading: false })
          return { success: false, error: 'Registration failed' }
        }
      },

      updateProfile: async (profileData) => {
        set({ isLoading: true, error: null })
        try {
          // Simulate API call
          await new Promise((resolve) => setTimeout(resolve, 500))

          const currentUser = get().user
          if (currentUser) {
            const updatedUser = { ...currentUser, ...profileData }
            set({ user: updatedUser, isLoading: false })
            return { success: true }
          }
          return { success: false, error: 'No user logged in' }
        } catch {
          set({ error: 'Profile update failed', isLoading: false })
          return { success: false, error: 'Profile update failed' }
        }
      },

      changePassword: async (currentPassword) => {
        set({ isLoading: true, error: null })
        try {
          // Simulate API call
          await new Promise((resolve) => setTimeout(resolve, 1000))

          // Mock validation
          if (currentPassword !== 'password') {
            set({ error: 'Current password is incorrect', isLoading: false })
            return { success: false, error: 'Current password is incorrect' }
          }

          set({ isLoading: false })
          return { success: true }
        } catch {
          set({ error: 'Password change failed', isLoading: false })
          return { success: false, error: 'Password change failed' }
        }
      },

      clearError: () => set({ error: null }),

      // Session management
      checkSession: () => {
        const user = get().user
        if (user) {
          set({ isAuthenticated: true })
        }
      },

      // Password reset
      requestPasswordReset: async () => {
        set({ isLoading: true, error: null })
        try {
          // Simulate API call
          await new Promise((resolve) => setTimeout(resolve, 1000))
          set({ isLoading: false })
          return { success: true }
        } catch {
          set({ error: 'Password reset failed', isLoading: false })
          return { success: false, error: 'Password reset failed' }
        }
      },

      resetPassword: async () => {
        set({ isLoading: true, error: null })
        try {
          // Simulate API call
          await new Promise((resolve) => setTimeout(resolve, 1000))
          set({ isLoading: false })
          return { success: true }
        } catch {
          set({ error: 'Password reset failed', isLoading: false })
          return { success: false, error: 'Password reset failed' }
        }
      },
    }),
    {
      name: 'command-center-auth',
      partialize: (state) => ({
        user: state.user,
        isAuthenticated: state.isAuthenticated,
      }),
    }
  )
)
