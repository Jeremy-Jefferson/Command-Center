import clsx from 'clsx'
import { Button } from '../ui'

const invoices = [
  {
    id: 'INV-2024-012',
    date: 'Mar 15, 2024',
    amount: '$79.00',
    status: 'paid',
  },
  {
    id: 'INV-2024-011',
    date: 'Feb 15, 2024',
    amount: '$79.00',
    status: 'paid',
  },
  {
    id: 'INV-2024-010',
    date: 'Jan 15, 2024',
    amount: '$79.00',
    status: 'paid',
  },
  {
    id: 'INV-2023-009',
    date: 'Dec 15, 2023',
    amount: '$79.00',
    status: 'paid',
  },
  {
    id: 'INV-2023-008',
    date: 'Nov 15, 2023',
    amount: '$79.00',
    status: 'paid',
  },
  {
    id: 'INV-2023-007',
    date: 'Oct 15, 2023',
    amount: '$79.00',
    status: 'paid',
  },
]

export default function InvoiceHistoryTable() {
  const statusColors = {
    paid: 'bg-status-success/10 text-status-success',
    pending: 'bg-status-warning/10 text-status-warning',
    failed: 'bg-status-error/10 text-status-error',
  }

  return (
    <div className="overflow-hidden rounded-xl border border-border-subtle bg-bg-secondary">
      <div className="border-b border-border-subtle px-6 py-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-text-primary">Invoice History</h3>
          <button className="text-[11px] font-medium text-accent-primary transition-colors hover:text-accent-hover">
            View All
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border-subtle">
              <th className="px-6 py-2.5 text-left text-[10px] font-semibold uppercase tracking-wider text-text-muted">Invoice</th>
              <th className="px-6 py-2.5 text-left text-[10px] font-semibold uppercase tracking-wider text-text-muted">Date</th>
              <th className="px-6 py-2.5 text-left text-[10px] font-semibold uppercase tracking-wider text-text-muted">Amount</th>
              <th className="px-6 py-2.5 text-left text-[10px] font-semibold uppercase tracking-wider text-text-muted">Status</th>
              <th className="px-6 py-2.5 text-right text-[10px] font-semibold uppercase tracking-wider text-text-muted">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-subtle">
            {invoices.map((invoice) => (
              <tr key={invoice.id} className="table-row-hover cursor-pointer transition-colors duration-150 hover:bg-bg-tertiary/30">
                <td className="whitespace-nowrap px-6 py-3">
                  <span className="text-xs font-medium text-text-primary">{invoice.id}</span>
                </td>
                <td className="whitespace-nowrap px-6 py-3">
                  <span className="text-xs text-text-secondary">{invoice.date}</span>
                </td>
                <td className="whitespace-nowrap px-6 py-3">
                  <span className="text-xs font-semibold text-text-primary tabular-nums">{invoice.amount}</span>
                </td>
                <td className="whitespace-nowrap px-6 py-3">
                  <span className={clsx('inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-medium', statusColors[invoice.status])}>
                    {invoice.status}
                  </span>
                </td>
                <td className="whitespace-nowrap px-6 py-3 text-right">
                  <button className="text-[11px] font-medium text-accent-primary transition-colors hover:text-accent-hover">
                    Download
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
