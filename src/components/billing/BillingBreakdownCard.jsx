export default function BillingBreakdownCard() {
  const breakdownItems = [
    { label: 'Base Plan (Business)', amount: '$59.00' },
    { label: 'Additional Seats (8 × $2.50)', amount: '$20.00' },
    { label: 'Extra Storage (10GB)', amount: '$0.00' },
    { label: 'API Overage', amount: '$0.00' },
  ]

  return (
    <div className="rounded-xl border border-border-subtle bg-bg-secondary p-6">
      <h3 className="text-xs font-semibold uppercase tracking-wider text-text-primary mb-5">Billing Breakdown</h3>

      <div className="space-y-3">
        {breakdownItems.map((item) => (
          <div key={item.label} className="flex items-center justify-between">
            <span className="text-xs text-text-secondary">{item.label}</span>
            <span className="text-xs font-medium text-text-primary tabular-nums">{item.amount}</span>
          </div>
        ))}
      </div>

      <div className="mt-4 border-t border-border-subtle pt-4">
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-text-primary">Total Monthly</span>
          <span className="text-base font-bold text-text-primary tabular-nums">$79.00</span>
        </div>
      </div>

      {/* Recent transactions */}
      <div className="mt-6 border-t border-border-subtle pt-5">
        <h4 className="text-[10px] font-semibold uppercase tracking-widest text-text-muted mb-3">Recent Transactions</h4>
        <div className="space-y-2.5">
          {[
            { desc: 'Mar 15 - Monthly subscription', amount: '-$79.00' },
            { desc: 'Mar 01 - Seat upgrade credit', amount: '+$5.00' },
            { desc: 'Feb 15 - Monthly subscription', amount: '-$79.00' },
          ].map((txn, idx) => (
            <div key={idx} className="flex items-center justify-between">
              <span className="text-[11px] text-text-muted">{txn.desc}</span>
              <span className={`text-[11px] font-medium tabular-nums ${txn.amount.startsWith('+') ? 'text-status-success' : 'text-text-primary'}`}>
                {txn.amount}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
