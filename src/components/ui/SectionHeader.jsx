import clsx from 'clsx'

export default function SectionHeader({
  title,
  subtitle,
  action,
  className,
}) {
  return (
    <div className={clsx('flex items-center justify-between', className)}>
      <div>
        <h3 className="text-lg font-semibold text-text-primary">{title}</h3>
        {subtitle && (
          <p className="text-sm text-text-tertiary mt-1">{subtitle}</p>
        )}
      </div>
      {action && (
        <div className="flex items-center gap-2">
          {action}
        </div>
      )}
    </div>
  )
}
