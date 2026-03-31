import clsx from 'clsx'

export default function EmptyState({
  icon,
  title,
  description,
  action,
  className,
}) {
  return (
    <div className={clsx('flex flex-col items-center justify-center py-12', className)}>
      {icon && (
        <div className="w-16 h-16 rounded-full bg-bg-tertiary flex items-center justify-center mb-4 text-text-tertiary">
          {icon}
        </div>
      )}
      <h3 className="text-lg font-semibold text-text-primary mb-2">{title}</h3>
      {description && (
        <p className="text-sm text-text-tertiary text-center max-w-sm mb-6">{description}</p>
      )}
      {action && action}
    </div>
  )
}
