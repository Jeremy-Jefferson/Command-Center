import { Button } from '../ui'

export default function PaymentMethodCard() {
  return (
    <div className="rounded-xl border border-border-subtle bg-bg-secondary p-6">
      <div className="flex items-center justify-between mb-5">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-text-primary">Payment Method</h3>
        <Button variant="ghost" size="sm">
          Edit
        </Button>
      </div>

      {/* Card info */}
      <div className="flex items-center gap-4 rounded-lg border border-border-subtle bg-bg-tertiary/50 p-4">
        <div className="flex h-12 w-16 items-center justify-center rounded-md bg-gradient-to-br from-blue-500 to-blue-600">
          <svg className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
          </svg>
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <p className="text-sm font-medium text-text-primary">Visa ending in 4242</p>
            <span className="rounded bg-blue-500/10 px-1.5 py-0.5 text-[9px] font-semibold uppercase tracking-wider text-blue-400">
              Visa
            </span>
          </div>
          <p className="mt-0.5 text-xs text-text-muted">Expires 12/2026</p>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-status-success/60" />
          <span className="text-[10px] font-medium text-text-muted">Default</span>
        </div>
      </div>

      {/* Billing contact */}
      <div className="mt-5 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs text-text-muted">Billing Contact</span>
          <span className="text-xs font-medium text-text-primary">John Doe</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-xs text-text-muted">Email</span>
          <span className="text-xs font-medium text-text-primary">john@company.com</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-xs text-text-muted">Account Owner</span>
          <span className="text-xs font-medium text-text-primary">John Doe</span>
        </div>
      </div>

      {/* Add payment method */}
      <button className="mt-4 flex w-full items-center justify-center gap-2 rounded-lg border border-dashed border-border-subtle py-3 text-xs font-medium text-text-secondary transition-all duration-150 hover:border-border-default hover:bg-bg-tertiary/30 hover:text-text-primary">
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4v16m8-8H4" />
        </svg>
        Add Payment Method
      </button>
    </div>
  )
}
