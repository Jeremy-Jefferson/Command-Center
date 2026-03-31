import BillingOverviewCard from '../components/billing/BillingOverviewCard'
import PaymentMethodCard from '../components/billing/PaymentMethodCard'
import UsageSummaryCard from '../components/billing/UsageSummaryCard'
import InvoiceHistoryTable from '../components/billing/InvoiceHistoryTable'
import BillingBreakdownCard from '../components/billing/BillingBreakdownCard'

export default function BillingPage() {
  return (
    <div className="space-y-5">
      {/* Page header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold text-text-primary">Billing</h1>
          <p className="mt-0.5 text-sm text-text-tertiary">Manage your subscription, payment methods, and invoices</p>
        </div>
      </div>

      {/* Plan overview */}
      <BillingOverviewCard />

      {/* Main content grid */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        {/* Left column - Payment & Usage */}
        <div className="lg:col-span-2 space-y-5">
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <PaymentMethodCard />
            <UsageSummaryCard />
          </div>

          {/* Invoice history */}
          <InvoiceHistoryTable />
        </div>

        {/* Right column - Billing breakdown */}
        <div className="lg:col-span-1">
          <BillingBreakdownCard />
        </div>
      </div>
    </div>
  )
}
