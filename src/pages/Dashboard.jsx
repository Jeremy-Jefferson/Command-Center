import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import clsx from 'clsx'
import { kpiStats, revenueData, recentActivity, projects, alerts, recentTransactions } from '../data/mockData'

function KPICard({ stat }) {
  const iconComponents = {
    currency: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    users: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
    folder: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
      </svg>
    ),
    chart: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
  }

  return (
    <div className="card-hover group rounded-xl border border-border-subtle bg-bg-secondary p-5">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-[10px] font-semibold uppercase tracking-widest text-text-muted">{stat.label}</p>
          <p className="mt-2 text-[28px] font-bold leading-none text-text-primary">{stat.value}</p>
          <div className="mt-2.5 flex items-center gap-1.5">
            <span
              className={clsx(
                'text-xs font-semibold',
                stat.changeType === 'positive' ? 'text-status-success' : 'text-status-error'
              )}
            >
              {stat.change}
            </span>
            <span className="text-[10px] text-text-muted">vs last month</span>
          </div>
        </div>
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent-subtle text-accent-primary transition-all duration-200 group-hover:bg-accent-primary/20">
          {iconComponents[stat.icon]}
        </div>
      </div>
    </div>
  )
}

function RevenueChart() {
  return (
    <div className="card-hover rounded-xl border border-border-subtle bg-bg-secondary p-6 shadow-md">
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-text-primary">Revenue Overview</h3>
          <p className="mt-1 text-sm text-text-tertiary">Monthly revenue and user growth</p>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="h-2.5 w-2.5 rounded-full bg-accent-primary" />
            <span className="text-xs font-medium text-text-secondary">Revenue</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-2.5 w-2.5 rounded-full bg-status-success" />
            <span className="text-xs font-medium text-text-secondary">Users</span>
          </div>
        </div>
      </div>

      <div className="h-80">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={revenueData}>
            <defs>
              <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#7c3aed" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.05)" />
            <XAxis dataKey="month" stroke="#71717a" fontSize={11} tickLine={false} axisLine={false} />
            <YAxis
              stroke="#71717a"
              fontSize={11}
              tickLine={false}
              axisLine={false}
              tickFormatter={(value) => `${value / 1000}k`}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: '#1c1c21',
                border: '1px solid rgba(255, 255, 255, 0.1)',
                borderRadius: '8px',
                color: '#fafafa',
                boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.6)',
              }}
              itemStyle={{ color: '#fafafa' }}
              labelStyle={{ color: '#a1a1aa' }}
            />
            <Area type="monotone" dataKey="revenue" stroke="#7c3aed" fillOpacity={1} fill="url(#colorRevenue)" strokeWidth={2.5} />
            <Area type="monotone" dataKey="users" stroke="#22c55e" fillOpacity={1} fill="url(#colorUsers)" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

function RecentActivity() {
  const typeColors = {
    deployment: 'bg-accent-primary',
    code: 'bg-status-info',
    create: 'bg-status-success',
    update: 'bg-status-warning',
    issue: 'bg-status-error',
  }

  return (
    <div className="card-hover rounded-xl border border-border-subtle bg-bg-secondary p-5">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-text-primary">Recent Activity</h3>
        <button className="text-[11px] font-medium text-accent-primary transition-colors hover:text-accent-hover">
          View all
        </button>
      </div>

      <div className="space-y-3">
        {recentActivity.map((activity) => (
          <div key={activity.id} className="flex items-center gap-3">
            <div className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-accent-primary to-accent-hover text-[10px] font-medium text-white">
              {activity.avatar}
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-xs text-text-primary">
                <span className="font-medium">{activity.user}</span>{' '}
                <span className="text-text-tertiary">{activity.action}</span>{' '}
                <span className="font-medium">{activity.target}</span>
              </p>
            </div>
            <div className="flex flex-shrink-0 items-center gap-2">
              <span className="text-[10px] text-text-muted">{activity.time}</span>
              <div className={clsx('h-1.5 w-1.5 rounded-full', typeColors[activity.type])} />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function ProjectCard({ project }) {
  const statusColors = {
    active: 'bg-status-success-subtle text-status-success',
    'at-risk': 'bg-status-warning-subtle text-status-warning',
    completed: 'bg-accent-subtle text-accent-primary',
  }

  const priorityColors = {
    high: 'text-status-error',
    medium: 'text-status-warning',
    low: 'text-status-success',
  }

  return (
    <div className="card-hover rounded-lg border border-border-subtle bg-bg-tertiary p-4">
      <div className="mb-3 flex items-start justify-between">
        <h4 className="text-sm font-medium text-text-primary">{project.name}</h4>
        <span className={clsx('rounded px-1.5 py-0.5 text-[10px] font-medium', statusColors[project.status])}>
          {project.status}
        </span>
      </div>

      <div className="mb-3">
        <div className="mb-1 flex items-center justify-between">
          <span className="text-[10px] text-text-muted">Progress</span>
          <span className="text-[10px] font-semibold text-text-primary">{project.progress}%</span>
        </div>
        <div className="h-1 overflow-hidden rounded-full bg-bg-elevated">
          <div
            className="h-full rounded-full bg-gradient-to-r from-accent-primary to-accent-hover transition-all duration-500"
            style={{ width: `${project.progress}%` }}
          />
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div className="flex -space-x-1.5">
          {project.team.map((member, idx) => (
            <div
              key={idx}
              className="flex h-5 w-5 items-center justify-center rounded-full border border-bg-tertiary bg-gradient-to-br from-accent-primary to-accent-hover text-[9px] font-medium text-white"
            >
              {member}
            </div>
          ))}
        </div>
        <span className={clsx('text-[10px] font-medium', priorityColors[project.priority])}>
          {project.priority}
        </span>
      </div>
    </div>
  )
}

function ProjectsSection() {
  return (
    <div className="card-hover rounded-xl border border-border-subtle bg-bg-secondary p-6">
      <div className="mb-5 flex items-center justify-between">
        <h3 className="text-sm font-semibold uppercase tracking-wider text-text-primary">Active Projects</h3>
        <button className="text-xs font-medium text-accent-primary transition-colors hover:text-accent-hover">
          View all
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {projects.filter((p) => p.status !== 'completed').map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  )
}

function AlertsPanel() {
  const typeStyles = {
    warning: {
      bg: 'bg-status-warning/5',
      border: 'border-status-warning/10',
      icon: 'text-status-warning',
      iconPath: 'M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z',
    },
    error: {
      bg: 'bg-status-error/5',
      border: 'border-status-error/10',
      icon: 'text-status-error',
      iconPath: 'M10 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2m7-2a9 9 0 11-18 0 9 9 0 0118 0z',
    },
    info: {
      bg: 'bg-status-info/5',
      border: 'border-status-info/10',
      icon: 'text-status-info',
      iconPath: 'M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z',
    },
    success: {
      bg: 'bg-status-success/5',
      border: 'border-status-success/10',
      icon: 'text-status-success',
      iconPath: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z',
    },
  }

  return (
    <div className="card-hover rounded-xl border border-border-subtle bg-bg-secondary p-5">
      <div className="mb-4 flex items-center justify-between">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-text-primary">Alerts & Tasks</h3>
        <span className="rounded px-1.5 py-0.5 text-[10px] font-medium text-status-error bg-status-error/10">
          {alerts.length} active
        </span>
      </div>

      <div className="space-y-2">
        {alerts.map((alert) => {
          const style = typeStyles[alert.type]
          return (
            <div key={alert.id} className={clsx('rounded-lg border p-3', style.bg, style.border)}>
              <div className="flex items-start gap-3">
                <svg className={clsx('mt-0.5 h-3.5 w-3.5 flex-shrink-0', style.icon)} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={style.iconPath} />
                </svg>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium text-text-primary">{alert.title}</p>
                  <p className="mt-0.5 text-[11px] text-text-secondary">{alert.message}</p>
                  <p className="mt-1 text-[10px] text-text-muted">{alert.time}</p>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function TransactionsTable() {
  const statusColors = {
    completed: 'bg-status-success/10 text-status-success',
    pending: 'bg-status-warning/10 text-status-warning',
    failed: 'bg-status-error/10 text-status-error',
  }

  return (
    <div className="overflow-hidden rounded-xl border border-border-subtle bg-bg-secondary">
      <div className="border-b border-border-subtle px-6 py-4">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-text-primary">Recent Transactions</h3>
          <button className="text-[11px] font-medium text-accent-primary transition-colors hover:text-accent-hover">
            View all
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border-subtle">
              <th className="px-6 py-2.5 text-left text-[10px] font-semibold uppercase tracking-wider text-text-muted">Transaction</th>
              <th className="px-6 py-2.5 text-left text-[10px] font-semibold uppercase tracking-wider text-text-muted">Customer</th>
              <th className="px-6 py-2.5 text-left text-[10px] font-semibold uppercase tracking-wider text-text-muted">Amount</th>
              <th className="px-6 py-2.5 text-left text-[10px] font-semibold uppercase tracking-wider text-text-muted">Status</th>
              <th className="px-6 py-2.5 text-left text-[10px] font-semibold uppercase tracking-wider text-text-muted">Date</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-subtle">
            {recentTransactions.map((txn) => (
              <tr key={txn.id} className="table-row-hover">
                <td className="whitespace-nowrap px-6 py-3">
                  <span className="text-xs font-medium text-text-primary">{txn.id}</span>
                </td>
                <td className="whitespace-nowrap px-6 py-3">
                  <div>
                    <p className="text-xs font-medium text-text-primary">{txn.customer}</p>
                    <p className="text-[10px] text-text-muted">{txn.email}</p>
                  </div>
                </td>
                <td className="whitespace-nowrap px-6 py-3">
                  <span className="text-xs font-semibold text-text-primary">{txn.amount}</span>
                </td>
                <td className="whitespace-nowrap px-6 py-3">
                  <span className={clsx('rounded px-1.5 py-0.5 text-[10px] font-medium', statusColors[txn.status])}>
                    {txn.status}
                  </span>
                </td>
                <td className="whitespace-nowrap px-6 py-3">
                  <span className="text-[11px] text-text-secondary">{txn.date}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default function Dashboard() {
  return (
    <div className="space-y-5">
      {/* Page header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold text-text-primary">Dashboard</h1>
          <p className="mt-0.5 text-sm text-text-tertiary">Welcome back, John. Here's what's happening today.</p>
        </div>
        <div className="flex items-center gap-2">
          <button className="btn-transition focus-ring rounded-lg border border-border-subtle bg-bg-secondary px-3 py-1.5 text-xs font-medium text-text-secondary hover:border-border-default hover:text-text-primary">
            Export
          </button>
          <button className="btn-transition focus-ring rounded-lg bg-accent-primary px-3 py-1.5 text-xs font-medium text-white hover:bg-accent-hover">
            Generate Report
          </button>
        </div>
      </div>

      {/* KPI cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpiStats.map((stat) => (
          <KPICard key={stat.id} stat={stat} />
        ))}
      </div>

      {/* Main content grid */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <RevenueChart />
        </div>
        <div className="lg:col-span-1">
          <RecentActivity />
        </div>
      </div>

      {/* Secondary content grid */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <ProjectsSection />
        <AlertsPanel />
      </div>

      {/* Transactions table */}
      <TransactionsTable />
    </div>
  )
}
