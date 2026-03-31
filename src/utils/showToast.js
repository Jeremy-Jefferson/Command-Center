import { useAppStore } from '../stores/useAppStore'

// Helper function to show toast
export function showToast({ type = 'info', title, message, duration = 5000 }) {
  const { addToast } = useAppStore.getState()
  addToast({ type, title, message, duration })
}
