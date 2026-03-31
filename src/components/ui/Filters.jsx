import clsx from 'clsx'
import Icon from './Icon'

export function FilterTabs({ tabs, selected, onChange, className }) {
  return (
    <div className={clsx('flex items-center gap-1 rounded-lg bg-bg-tertiary p-1', className)}>
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onChange(tab.id)}
          className={clsx(
            'rounded-md px-3 py-1.5 text-xs font-medium transition-all duration-150 flex items-center gap-2',
            selected === tab.id
              ? 'bg-accent-primary text-white shadow-sm'
              : 'text-text-secondary hover:text-text-primary'
          )}
        >
          {tab.label}
          {tab.count !== undefined && (
            <span className={clsx(
              'text-[10px] px-1.5 py-0.5 rounded-full',
              selected === tab.id ? 'bg-white/20' : 'bg-bg-elevated'
            )}>
              {tab.count}
            </span>
          )}
        </button>
      ))}
    </div>
  )
}

export function SortDropdown({ value, onChange, options, className }) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className={clsx(
        'rounded-lg border border-border-subtle bg-bg-secondary px-3 py-2 text-xs text-text-primary',
        'focus:border-accent-primary focus:outline-none focus:ring-1 focus:ring-accent-primary',
        className
      )}
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          Sort by: {option.label}
        </option>
      ))}
    </select>
  )
}

export function DepartmentFilter({ selected, onChange, departments, className }) {
  return (
    <div className={clsx('flex flex-wrap items-center gap-2', className)}>
      <button
        onClick={() => onChange('all')}
        className={clsx(
          'rounded-lg px-3 py-1.5 text-xs font-medium transition-all duration-150',
          selected === 'all'
            ? 'bg-accent-primary text-white'
            : 'bg-bg-tertiary text-text-secondary hover:text-text-primary'
        )}
      >
        All
      </button>
      {departments.map((dept) => (
        <button
          key={dept}
          onClick={() => onChange(dept)}
          className={clsx(
            'rounded-lg px-3 py-1.5 text-xs font-medium transition-all duration-150',
            selected === dept
              ? 'bg-accent-primary text-white'
              : 'bg-bg-tertiary text-text-secondary hover:text-text-primary'
          )}
        >
          {dept}
        </button>
      ))}
    </div>
  )
}

export function TimeRangeSelector({ selected, onChange, ranges = ['7D', '30D', '90D', '12M'], className }) {
  return (
    <div className={clsx('flex items-center gap-1 rounded-lg bg-bg-tertiary p-1', className)}>
      {ranges.map((range) => (
        <button
          key={range}
          onClick={() => onChange(range)}
          className={clsx(
            'rounded-md px-3 py-1.5 text-xs font-medium transition-all duration-150',
            selected === range
              ? 'bg-accent-primary text-white shadow-sm'
              : 'text-text-secondary hover:text-text-primary'
          )}
        >
          {range}
        </button>
      ))}
    </div>
  )
}

export function SearchFilter({ value, onChange, placeholder = 'Search...', className }) {
  return (
    <div className={clsx('relative', className)}>
      <Icon
        name="search"
        size="sm"
        className="absolute left-3 top-1/2 -translate-y-1/2 text-text-muted"
      />
      <input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={clsx(
          'w-full rounded-lg border border-border-subtle bg-bg-tertiary py-2 pl-10 pr-4 text-sm',
          'text-text-primary placeholder-text-muted',
          'transition-all duration-200 focus:border-accent-primary focus:outline-none focus:ring-1 focus:ring-accent-primary/30'
        )}
      />
    </div>
  )
}

export function FilterBar({ children, className }) {
  return (
    <div className={clsx('flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between', className)}>
      {children}
    </div>
  )
}
