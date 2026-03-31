import clsx from 'clsx'

export default function ProgressBar({
  value = 0,
  max = 100,
  size = 'md',
  variant = 'default',
  showLabel = false,
  className,
}) {
  const percentage = Math.min(100, Math.max(0, (value / max) * 100))

  const sizes = {
    sm: 'h-1',
    md: 'h-2',
    lg: 'h-3',
  }

  const variants = {
    default: 'bg-accent-primary',
    success: 'bg-status-success',
    warning: 'bg-status-warning',
    error: 'bg-status-error',
  }

  return (
    <div className={clsx('w-full', className)}>
      {showLabel && (
        <div className="flex items-center justify-between text-sm mb-1">
          <span className="text-text-tertiary">Progress</span>
          <span className="text-text-primary font-medium">{Math.round(percentage)}%</span>
        </div>
      )}
      <div className={clsx('w-full bg-bg-elevated rounded-full overflow-hidden', sizes[size])}>
        <div
          className={clsx('h-full rounded-full transition-all duration-500', variants[variant])}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  )
}
