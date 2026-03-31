import { ProgressBar } from '../ui'

export default function UsageSummaryCard() {
  const usageMetrics = [
    { label: 'Team Seats', used: 18, total: 25, unit: 'seats' },
    { label: 'Storage', used: 67, total: 100, unit: 'GB' },
    { label: 'API Calls', used: 84500, total: 100000, unit: 'calls' },
    { label: 'Automation Credits', used: 1240, total: 2000, unit: 'credits' },
  ]

  return (
    <div className="rounded-xl border border-border-subtle bg-bg-secondary p-6">
      <h3 className="text-xs font-semibold uppercase tracking-wider text-text-primary mb-5">Usage & Limits</h3>

      <div className="space-y-5">
        {usageMetrics.map((metric) => {
          const percentage = Math.round((metric.used / metric.total) * 100)
          const isHigh = percentage >= 80

          return (
            <div key={metric.label}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-text-primary">{metric.label}</span>
                <span className="text-xs font-medium text-text-secondary tabular-nums">
                  {metric.used.toLocaleString()} / {metric.total.toLocaleString()} {metric.unit}
                </span>
              </div>
              <div className="relative">
                <ProgressBar
                  value={percentage}
                  className={isHigh ? 'bg-status-warning' : 'bg-accent-primary'}
                />
                {isHigh && (
                  <div className="absolute -right-1 top-1/2 -translate-y-1/2">
                    <span className="flex h-2 w-2 items-center justify-center">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-status-warning opacity-75" />
                      <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-status-warning" />
                    </span>
                  </div>
                )}
              </div>
              {isHigh && (
                <p className="mt-1.5 text-[10px] font-medium text-status-warning flex items-center gap-1">
                  <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                  </svg>
                  Approaching limit ({percentage}% used)
                </p>
              )}
            </div>
          )
        })}
      </div>

      {/* Spend summary */}
      <div className="mt-6 border-t border-border-subtle pt-5">
        <h4 className="text-[10px] font-semibold uppercase tracking-widest text-text-muted mb-3">Spend Summary</h4>
        <div className="grid grid-cols-3 gap-4">
          <div>
            <p className="text-[10px] text-text-muted">Monthly Spend</p>
            <p className="mt-1 text-lg font-bold text-text-primary tabular-nums">$79.00</p>
          </div>
          <div>
            <p className="text-[10px] text-text-muted">Invoices Paid</p>
            <p className="mt-1 text-lg font-bold text-text-primary tabular-nums">12</p>
          </div>
          <div>
            <p className="text-[10px] text-text-muted">Open Balance</p>
            <p className="mt-1 text-lg font-bold text-status-success tabular-nums">$0.00</p>
          </div>
        </div>
      </div>
    </div>
  )
}
