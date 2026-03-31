import { Button } from '../ui'

export default function BillingOverviewCard() {
  return (
    <div className="rounded-xl border border-border-subtle bg-bg-secondary p-6">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
        {/* Plan info */}
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent-subtle">
              <svg className="h-5 w-5 text-accent-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
              </svg>
            </div>
            <div>
              <div className="flex items-center gap-2.5">
                <h3 className="text-xl font-bold text-text-primary">Business Plan</h3>
                <span className="rounded-md bg-accent-subtle px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-accent-primary">
                  Current
                </span>
              </div>
              <p className="mt-0.5 text-sm text-text-tertiary">Your current subscription</p>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-widest text-text-muted">Billing Cycle</p>
              <p className="mt-1 text-sm font-medium text-text-primary">Monthly</p>
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-widest text-text-muted">Next Renewal</p>
              <p className="mt-1 text-sm font-medium text-text-primary">Apr 15, 2024</p>
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-widest text-text-muted">Amount</p>
              <p className="mt-1 text-sm font-medium text-text-primary">$79.00/mo</p>
            </div>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-widest text-text-muted">Status</p>
              <div className="mt-1 flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-status-success" />
                <span className="text-sm font-medium text-status-success">Active</span>
              </div>
            </div>
          </div>

          <div className="mt-5">
            <p className="text-[10px] font-semibold uppercase tracking-widest text-text-muted mb-2">Included Features</p>
            <div className="flex flex-wrap gap-2">
              {['Up to 25 team members', '100GB storage', 'Priority support', 'Advanced analytics', 'API access', 'Custom integrations'].map((feature) => (
                <span key={feature} className="rounded-md bg-bg-tertiary/70 px-2 py-1 text-[11px] text-text-secondary">
                  {feature}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col gap-2 lg:items-end">
          <Button variant="primary" size="sm">
            Upgrade Plan
          </Button>
          <Button variant="ghost" size="sm">
            Manage Subscription
          </Button>
        </div>
      </div>
    </div>
  )
}
