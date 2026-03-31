import clsx from 'clsx'

export default function Skeleton({
  className,
  variant = 'rectangular',
  width,
  height,
  ...props
}) {
  const variants = {
    rectangular: 'rounded-lg',
    circular: 'rounded-full',
    text: 'rounded',
  }

  return (
    <div
      className={clsx(
        'animate-pulse bg-bg-tertiary',
        variants[variant],
        className
      )}
      style={{
        width: width,
        height: height,
      }}
      {...props}
    />
  )
}

// Preset skeleton components
Skeleton.Text = function SkeletonText({ lines = 3, className }) {
  return (
    <div className={clsx('space-y-2', className)}>
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton
          key={i}
          variant="text"
          className="h-4"
          style={{ width: i === lines - 1 ? '60%' : '100%' }}
        />
      ))}
    </div>
  )
}

Skeleton.Avatar = function SkeletonAvatar({ size = 'md', className }) {
  const sizes = {
    sm: 'w-8 h-8',
    md: 'w-10 h-10',
    lg: 'w-12 h-12',
  }

  return (
    <Skeleton
      variant="circular"
      className={clsx(sizes[size], className)}
    />
  )
}

Skeleton.Card = function SkeletonCard({ className }) {
  return (
    <div className={clsx('p-6 space-y-4', className)}>
      <Skeleton className="h-6 w-1/3" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-2/3" />
    </div>
  )
}
