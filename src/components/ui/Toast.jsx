import { useEffect } from 'react'
import clsx from 'clsx'
import Icon from './Icon'
import { useAppStore } from '../../stores/useAppStore'

const toastStyles = {
  success: {
    bg: 'bg-status-success/10 border-status-success/20',
    icon: 'checkCircle',
    iconColor: 'text-status-success',
  },
  error: {
    bg: 'bg-status-error/10 border-status-error/20',
    icon: 'xCircle',
    iconColor: 'text-status-error',
  },
  warning: {
    bg: 'bg-status-warning/10 border-status-warning/20',
    icon: 'warning',
    iconColor: 'text-status-warning',
  },
  info: {
    bg: 'bg-status-info/10 border-status-info/20',
    icon: 'info',
    iconColor: 'text-status-info',
  },
}

function ToastItem({ toast }) {
  const removeToast = useAppStore((state) => state.removeToast)
  const style = toastStyles[toast.type] || toastStyles.info

  useEffect(() => {
    if (toast.duration !== 0) {
      const timer = setTimeout(() => {
        removeToast(toast.id)
      }, toast.duration || 5000)

      return () => clearTimeout(timer)
    }
  }, [toast.id, toast.duration, removeToast])

  return (
    <div
      className={clsx(
        'flex items-start gap-3 rounded-lg border p-4 shadow-lg transition-all duration-300',
        style.bg
      )}
      role="alert"
      aria-live="polite"
    >
      <Icon name={style.icon} size="sm" className={clsx('mt-0.5 flex-shrink-0', style.iconColor)} />
      <div className="flex-1 min-w-0">
        {toast.title && (
          <p className="text-sm font-medium text-text-primary">{toast.title}</p>
        )}
        {toast.message && (
          <p className="mt-0.5 text-xs text-text-secondary">{toast.message}</p>
        )}
      </div>
      <button
        onClick={() => removeToast(toast.id)}
        className="flex-shrink-0 rounded p-1 text-text-muted hover:text-text-primary hover:bg-bg-tertiary transition-colors"
        aria-label="Dismiss notification"
      >
        <Icon name="x" size="xs" />
      </button>
    </div>
  )
}

export default function Toast() {
  const toasts = useAppStore((state) => state.toasts)

  if (toasts.length === 0) return null

  return (
    <div
      className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 w-full max-w-sm"
      aria-label="Notifications"
    >
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} />
      ))}
    </div>
  )
}
