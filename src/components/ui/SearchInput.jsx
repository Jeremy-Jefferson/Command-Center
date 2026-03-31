import clsx from 'clsx'

export default function SearchInput({
  value,
  onChange,
  placeholder = 'Search...',
  className,
  ...props
}) {
  return (
    <div className={clsx('relative', className)}>
      <svg
        className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-tertiary"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
        />
      </svg>
      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={clsx(
          'w-full pl-10 pr-4 py-2 rounded-lg text-sm',
          'bg-bg-tertiary border border-border-subtle',
          'text-text-primary placeholder-text-tertiary',
          'focus:outline-none focus:ring-2 focus:ring-accent-primary/50 focus:border-accent-primary',
          'transition-all duration-200'
        )}
        {...props}
      />
    </div>
  )
}
