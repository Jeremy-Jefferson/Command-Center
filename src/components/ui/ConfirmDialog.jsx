import { useEffect, useRef } from 'react'
import clsx from 'clsx'
import Button from './Button'
import Icon from './Icon'

const dialogStyles = {
  danger: {
    icon: 'warning',
    iconColor: 'text-status-error',
    iconBg: 'bg-status-error/10',
  },
  warning: {
    icon: 'warning',
    iconColor: 'text-status-warning',
    iconBg: 'bg-status-warning/10',
  },
  info: {
    icon: 'info',
    iconColor: 'text-status-info',
    iconBg: 'bg-status-info/10',
  },
  success: {
    icon: 'checkCircle',
    iconColor: 'text-status-success',
    iconBg: 'bg-status-success/10',
  },
}

export default function ConfirmDialog({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  variant = 'danger',
  isLoading = false,
}) {
  const dialogRef = useRef(null)
  const style = dialogStyles[variant] || dialogStyles.danger

  useEffect(() => {
    if (isOpen) {
      dialogRef.current?.focus()
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }

    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose()
      }
    }

    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [isOpen, onClose])

  if (!isOpen) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="dialog-title"
      aria-describedby="dialog-description"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Dialog */}
      <div
        ref={dialogRef}
        tabIndex={-1}
        className="relative w-full max-w-md rounded-xl border border-border-subtle bg-bg-secondary shadow-xl animate-in fade-in zoom-in-95 duration-200"
      >
        <div className="p-6">
          <div className="flex items-start gap-4">
            <div className={clsx('flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full', style.iconBg)}>
              <Icon name={style.icon} size="md" className={style.iconColor} />
            </div>
            <div className="flex-1">
              <h3 id="dialog-title" className="text-lg font-semibold text-text-primary">
                {title}
              </h3>
              <p id="dialog-description" className="mt-2 text-sm text-text-secondary">
                {message}
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 border-t border-border-subtle bg-bg-tertiary/50 px-6 py-4 rounded-b-xl">
          <Button
            variant="secondary"
            onClick={onClose}
            disabled={isLoading}
          >
            {cancelText}
          </Button>
          <Button
            variant={variant === 'danger' ? 'danger' : 'primary'}
            onClick={onConfirm}
            disabled={isLoading}
          >
            {isLoading ? (
              <>
                <Icon name="refresh" size="sm" className="mr-2 animate-spin" />
                Processing...
              </>
            ) : (
              confirmText
            )}
          </Button>
        </div>
      </div>
    </div>
  )
}
