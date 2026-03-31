import clsx from 'clsx'

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className,
  disabled = false,
  ...props
}) {
  const variants = {
    primary: 'bg-accent-primary hover:bg-accent-hover hover:shadow-lg hover:shadow-accent-primary/20 active:bg-accent-muted text-white',
    secondary: 'bg-bg-secondary border border-border-subtle text-text-secondary hover:text-text-primary hover:border-border-default hover:bg-bg-tertiary active:bg-bg-elevated',
    ghost: 'text-text-secondary hover:text-text-primary hover:bg-bg-tertiary active:bg-bg-elevated',
    danger: 'bg-status-error hover:bg-status-error/90 hover:shadow-lg hover:shadow-status-error/20 active:bg-status-error/80 text-white',
  }

  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base',
  }

  return (
    <button
      className={clsx(
        'btn-transition focus-ring inline-flex items-center justify-center font-medium rounded-lg',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        variants[variant],
        sizes[size],
        className
      )}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  )
}
