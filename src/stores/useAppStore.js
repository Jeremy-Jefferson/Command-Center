import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export const useAppStore = create(
  persist(
    (set) => ({
      // Sidebar state
      sidebarOpen: false,
      setSidebarOpen: (open) => set({ sidebarOpen: open }),
      toggleSidebar: () => set((state) => ({ sidebarOpen: !state.sidebarOpen })),

      // Theme
      theme: 'dark',
      setTheme: (theme) => set({ theme }),
      toggleTheme: () => set((state) => ({ theme: state.theme === 'dark' ? 'light' : 'dark' })),

      // User preferences
      preferences: {
        defaultView: 'Dashboard',
        timezone: 'America/Chicago',
        notifications: {
          emailSummary: true,
          pushNotifications: true,
          projectUpdates: true,
          billingAlerts: true,
          teamActivity: false,
          marketingEmails: false,
        },
      },
      setPreferences: (preferences) => set({ preferences }),
      updatePreference: (key, value) =>
        set((state) => ({
          preferences: { ...state.preferences, [key]: value },
        })),
      updateNotificationPreference: (key, value) =>
        set((state) => ({
          preferences: {
            ...state.preferences,
            notifications: {
              ...state.preferences.notifications,
              [key]: value,
            },
          },
        })),

      // Loading states
      loading: {},
      setLoading: (key, value) =>
        set((state) => ({
          loading: { ...state.loading, [key]: value },
        })),

      // Error states
      errors: {},
      setError: (key, error) =>
        set((state) => ({
          errors: { ...state.errors, [key]: error },
        })),
      clearError: (key) =>
        set((state) => {
          const newErrors = { ...state.errors }
          delete newErrors[key]
          return { errors: newErrors }
        }),
      clearAllErrors: () => set({ errors: {} }),

      // Search
      searchQuery: '',
      setSearchQuery: (query) => set({ searchQuery: query }),

      // Filters
      filters: {},
      setFilter: (key, value) =>
        set((state) => ({
          filters: { ...state.filters, [key]: value },
        })),
      clearFilter: (key) =>
        set((state) => {
          const newFilters = { ...state.filters }
          delete newFilters[key]
          return { filters: newFilters }
        }),
      clearAllFilters: () => set({ filters: {} }),

      // Sort
      sortBy: 'name',
      setSortBy: (sortBy) => set({ sortBy }),

      // Pagination
      pagination: {
        page: 1,
        pageSize: 10,
        total: 0,
      },
      setPagination: (pagination) =>
        set((state) => ({
          pagination: { ...state.pagination, ...pagination },
        })),
      setPage: (page) =>
        set((state) => ({
          pagination: { ...state.pagination, page },
        })),
      setPageSize: (pageSize) =>
        set((state) => ({
          pagination: { ...state.pagination, pageSize, page: 1 },
        })),

      // Selected items
      selectedItems: [],
      setSelectedItems: (items) => set({ selectedItems: items }),
      toggleSelectedItem: (item) =>
        set((state) => ({
          selectedItems: state.selectedItems.includes(item)
            ? state.selectedItems.filter((i) => i !== item)
            : [...state.selectedItems, item],
        })),
      clearSelectedItems: () => set({ selectedItems: [] }),

      // Modal state
      modal: null,
      openModal: (modal) => set({ modal }),
      closeModal: () => set({ modal: null }),

      // Toast notifications
      toasts: [],
      addToast: (toast) =>
        set((state) => ({
          toasts: [
            ...state.toasts,
            { id: Date.now(), ...toast },
          ],
        })),
      removeToast: (id) =>
        set((state) => ({
          toasts: state.toasts.filter((toast) => toast.id !== id),
        })),
      clearToasts: () => set({ toasts: [] }),
    }),
    {
      name: 'command-center-storage',
      partialize: (state) => ({
        theme: state.theme,
        preferences: state.preferences,
        sidebarOpen: state.sidebarOpen,
      }),
    }
  )
)
