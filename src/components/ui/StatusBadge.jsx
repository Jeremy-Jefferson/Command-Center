import clsx from 'clsx'

export default function StatusBadge({
  status,
  variant = 'default',
  size = 'md',
  className,
}) {
  const variants = {
    default: 'bg-bg-tertiary text-text-secondary',
    success: 'bg-status-success/10 text-status-success',
    warning: 'bg-status-warning/10 text-status-warning',
    error: 'bg-status-error/10 text-status-error',
    info: 'bg-status-info/10 text-status-info',
    accent: 'bg-accent-primary/10 text-accent-primary',
  }

  const sizes = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-1 text-xs',
    lg: 'px-3 py-1.5 text-sm',
  }

  return (
    <span
      className={clsx(
        'inline-flex items-center font-medium rounded-md',
        variants[variant],
        sizes[size],
        className
      )}
    >
      {status}
    </span>
  )
}
