import clsx from 'clsx'
import Icon from './Icon'

function TableHeader({ columns, sortBy, sortOrder, onSort }) {
  return (
    <thead>
      <tr className="border-b border-border-subtle">
        {columns.map((column) => (
          <th
            key={column.key}
            className={clsx(
              'px-6 py-2.5 text-left text-[10px] font-semibold uppercase tracking-wider text-text-muted',
              column.sortable && 'cursor-pointer hover:text-text-primary transition-colors',
              column.align === 'right' && 'text-right',
              column.align === 'center' && 'text-center'
            )}
            onClick={() => column.sortable && onSort?.(column.key)}
          >
            <div className={clsx('flex items-center gap-1', column.align === 'right' && 'justify-end', column.align === 'center' && 'justify-center')}>
              {column.label}
              {column.sortable && sortBy === column.key && (
                <Icon
                  name={sortOrder === 'asc' ? 'chevronUp' : 'chevronDown'}
                  size="xs"
                  className="text-accent-primary"
                />
              )}
            </div>
          </th>
        ))}
      </tr>
    </thead>
  )
}

function TableRow({ row, columns, onRowClick }) {
  return (
    <tr
      className={clsx(
        'table-row-hover transition-colors duration-150',
        onRowClick && 'cursor-pointer'
      )}
      onClick={() => onRowClick?.(row)}
    >
      {columns.map((column) => (
        <td
          key={column.key}
          className={clsx(
            'whitespace-nowrap px-6 py-3',
            column.align === 'right' && 'text-right',
            column.align === 'center' && 'text-center'
          )}
        >
          {column.render ? column.render(row) : row[column.key]}
        </td>
      ))}
    </tr>
  )
}

function EmptyState({ message, icon = 'document' }) {
  return (
    <tr>
      <td colSpan={100} className="px-6 py-12 text-center">
        <div className="flex flex-col items-center justify-center">
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-bg-tertiary">
            <Icon name={icon} size="lg" className="text-text-muted" />
          </div>
          <p className="text-sm text-text-muted">{message}</p>
        </div>
      </td>
    </tr>
  )
}

export default function Table({
  columns,
  data,
  sortBy,
  sortOrder,
  onSort,
  onRowClick,
  emptyMessage = 'No data available',
  emptyIcon = 'document',
  className,
  ...props
}) {
  return (
    <div className={clsx('overflow-hidden rounded-xl border border-border-subtle bg-bg-secondary', className)} {...props}>
      <div className="overflow-x-auto">
        <table className="w-full">
          <TableHeader
            columns={columns}
            sortBy={sortBy}
            sortOrder={sortOrder}
            onSort={onSort}
          />
          <tbody className="divide-y divide-border-subtle">
            {data.length > 0 ? (
              data.map((row, index) => (
                <TableRow
                  key={row.id || index}
                  row={row}
                  columns={columns}
                  onRowClick={onRowClick}
                />
              ))
            ) : (
              <EmptyState message={emptyMessage} icon={emptyIcon} />
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
