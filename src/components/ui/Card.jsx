import clsx from 'clsx'

export default function Card({
  children,
  className,
  padding = 'md',
  hover = false,
  ...props
}) {
  const paddingSizes = {
    none: '',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
  }

  return (
    <div
      className={clsx(
        'bg-bg-secondary border border-border-subtle rounded-xl',
        paddingSizes[padding],
        hover && 'hover:border-border-default transition-colors',
        className
      )}
      {...props}
    >
      {children}
    </div>
  )
}
