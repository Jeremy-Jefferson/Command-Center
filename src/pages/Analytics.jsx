import { useState } from 'react'
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell } from 'recharts'
import clsx from 'clsx'

// Mock data for analytics
const revenueData = [
  { month: 'Jan', revenue: 65000, users: 4200, sessions: 12500 },
  { month: 'Feb', revenue: 72000, users: 4800, sessions: 14200 },
  { month: 'Mar', revenue: 68000, users: 5100, sessions: 13800 },
  { month: 'Apr', revenue: 85000, users: 5800, sessions: 16500 },
  { month: 'May', revenue: 92000, users: 6200, sessions: 18200 },
  { month: 'Jun', revenue: 88000, users: 6800, sessions: 17800 },
  { month: 'Jul', revenue: 95000, users: 7200, sessions: 19500 },
  { month: 'Aug', revenue: 102000, users: 7800, sessions: 21200 },
  { month: 'Sep', revenue: 98000, users: 8100, sessions: 20800 },
  { month: 'Oct', revenue: 115000, users: 8400, sessions: 23500 },
  { month: 'Nov', revenue: 124563, users: 8942, sessions: 25200 },
  { month: 'Dec', revenue: 132000, users: 9200, sessions: 26800 },
]

const weeklyData = [
  { day: 'Mon', revenue: 4200, users: 280, sessions: 850 },
  { day: 'Tue', revenue: 4800, users: 320, sessions: 920 },
  { day: 'Wed', revenue: 5100, users: 340, sessions: 980 },
  { day: 'Thu', revenue: 4600, users: 310, sessions: 890 },
  { day: 'Fri', revenue: 5400, users: 360, sessions: 1050 },
  { day: 'Sat', revenue: 3800, users: 250, sessions: 720 },
  { day: 'Sun', revenue: 3200, users: 210, sessions: 620 },
]

const trafficSources = [
  { name: 'Organic Search', value: 42, color: '#7c3aed' },
  { name: 'Direct', value: 28, color: '#22c55e' },
  { name: 'Social Media', value: 18, color: '#3b82f6' },
  { name: 'Referral', value: 8, color: '#f59e0b' },
  { name: 'Email', value: 4, color: '#ef4444' },
]

const topPages = [
  { page: '/dashboard', views: 12450, bounce: '32%' },
  { page: '/analytics', views: 8920, bounce: '28%' },
  { page: '/projects', views: 6540, bounce: '35%' },
  { page: '/settings', views: 4320, bounce: '42%' },
  { page: '/team', views: 3210, bounce: '38%' },
]

const stats = [
  { label: 'Total Revenue', value: '$124,563', change: '+12.5%', changeType: 'positive' },
  { label: 'Active Users', value: '8,942', change: '+8.2%', changeType: 'positive' },
  { label: 'Conversion Rate', value: '3.24%', change: '-0.4%', changeType: 'negative' },
  { label: 'Avg. Session', value: '4m 32s', change: '+15s', changeType: 'positive' },
]

function StatCard({ stat }) {
  return (
    <div className="rounded-xl border border-border-subtle bg-bg-secondary p-5">
      <p className="text-[10px] font-semibold uppercase tracking-widest text-text-muted">{stat.label}</p>
      <p className="mt-2 text-2xl font-bold text-text-primary">{stat.value}</p>
      <div className="mt-2 flex items-center gap-1.5">
        <span
          className={clsx(
            'text-xs font-semibold',
            stat.changeType === 'positive' ? 'text-status-success' : 'text-status-error'
          )}
        >
          {stat.change}
        </span>
        <span className="text-[10px] text-text-muted">vs last period</span>
      </div>
    </div>
  )
}

function TimeRangeSelector({ selected, onChange }) {
  const ranges = ['7D', '30D', '90D', '12M']

  return (
    <div className="flex items-center gap-1 rounded-lg bg-bg-tertiary p-1">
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

function RevenueChart() {
  return (
    <div className="rounded-xl border border-border-subtle bg-bg-secondary p-5">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-text-primary">Revenue Trend</h3>
          <p className="mt-0.5 text-[11px] text-text-muted">Monthly revenue performance</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-accent-primary" />
            <span className="text-[10px] text-text-secondary">Revenue</span>
          </div>
        </div>
      </div>
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={revenueData}>
            <defs>
              <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#7c3aed" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.05)" />
            <XAxis dataKey="month" stroke="#71717a" fontSize={10} tickLine={false} axisLine={false} />
            <YAxis stroke="#71717a" fontSize={10} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value / 1000}k`} />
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
            <Area type="monotone" dataKey="revenue" stroke="#7c3aed" fillOpacity={1} fill="url(#colorRevenue)" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

function UserGrowthChart() {
  return (
    <div className="rounded-xl border border-border-subtle bg-bg-secondary p-5">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-text-primary">User Growth</h3>
          <p className="mt-0.5 text-[11px] text-text-muted">Monthly active users</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-status-success" />
            <span className="text-[10px] text-text-secondary">Users</span>
          </div>
        </div>
      </div>
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={revenueData}>
            <defs>
              <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#22c55e" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.05)" />
            <XAxis dataKey="month" stroke="#71717a" fontSize={10} tickLine={false} axisLine={false} />
            <YAxis stroke="#71717a" fontSize={10} tickLine={false} axisLine={false} tickFormatter={(value) => `${value / 1000}k`} />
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
            <Area type="monotone" dataKey="users" stroke="#22c55e" fillOpacity={1} fill="url(#colorUsers)" strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

function SessionsChart() {
  return (
    <div className="rounded-xl border border-border-subtle bg-bg-secondary p-5">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-text-primary">Weekly Sessions</h3>
          <p className="mt-0.5 text-[11px] text-text-muted">Daily session breakdown</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-cyan-400" />
            <span className="text-[10px] text-text-secondary">Sessions</span>
          </div>
        </div>
      </div>
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={weeklyData}>
            <defs>
              <linearGradient id="colorSessions" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#22d3ee" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255, 255, 255, 0.05)" />
            <XAxis dataKey="day" stroke="#71717a" fontSize={10} tickLine={false} axisLine={false} />
            <YAxis stroke="#71717a" fontSize={10} tickLine={false} axisLine={false} />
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
            <Area type="monotone" dataKey="sessions" stroke="#22d3ee" fillOpacity={1} fill="url(#colorSessions)" strokeWidth={2} dot={false} activeDot={{ r: 4, strokeWidth: 2 }} />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

function TrafficSourcesChart() {
  return (
    <div className="rounded-xl border border-border-subtle bg-bg-secondary p-4">
      <div className="mb-3">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-text-primary">Traffic Sources</h3>
        <p className="mt-0.5 text-[11px] text-text-muted">Where your visitors come from</p>
      </div>
      <div className="flex items-center gap-6">
        <div className="flex-[0_0_55%]">
          <div className="relative aspect-square max-h-[240px] flex items-center justify-center">
            {/* Donut chart */}
            <div className="relative w-full h-full z-10">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={trafficSources}
                    cx="50%"
                    cy="50%"
                    innerRadius="55%"
                    outerRadius="90%"
                    paddingAngle={2}
                    dataKey="value"
                    stroke="rgba(255, 255, 255, 0.08)"
                    strokeWidth={2}
                  >
                    {trafficSources.map((entry, index) => (
                      <Cell
                        key={`cell-${index}`}
                        fill={entry.color}
                        fillOpacity={0.9}
                      />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#1c1c21',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      borderRadius: '8px',
                      color: '#fafafa',
                      boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.6)',
                    }}
                    itemStyle={{ color: '#fafafa' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
        <div className="flex-1 space-y-4">
          {trafficSources.map((source) => (
            <div key={source.name} className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="h-3 w-3 rounded-full flex-shrink-0" style={{ backgroundColor: source.color }} />
                <span className="text-sm text-text-secondary truncate">{source.name}</span>
              </div>
              <span className="text-sm font-medium text-text-primary flex-shrink-0">{source.value}%</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function TopPagesTable() {
  return (
    <div className="rounded-xl border border-border-subtle bg-bg-secondary">
      <div className="border-b border-border-subtle px-5 py-4">
        <h3 className="text-xs font-semibold uppercase tracking-wider text-text-primary">Top Pages</h3>
        <p className="mt-0.5 text-[11px] text-text-muted">Most visited pages</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border-subtle">
              <th className="px-5 py-2.5 text-left text-[10px] font-semibold uppercase tracking-wider text-text-muted">Page</th>
              <th className="px-5 py-2.5 text-left text-[10px] font-semibold uppercase tracking-wider text-text-muted">Views</th>
              <th className="px-5 py-2.5 text-left text-[10px] font-semibold uppercase tracking-wider text-text-muted">Bounce Rate</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border-subtle">
            {topPages.map((page) => (
              <tr key={page.page} className="table-row-hover">
                <td className="whitespace-nowrap px-5 py-3">
                  <span className="text-xs font-medium text-text-primary">{page.page}</span>
                </td>
                <td className="whitespace-nowrap px-5 py-3">
                  <span className="text-xs text-text-secondary">{page.views.toLocaleString()}</span>
                </td>
                <td className="whitespace-nowrap px-5 py-3">
                  <span className="text-xs text-text-secondary">{page.bounce}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default function Analytics() {
  const [timeRange, setTimeRange] = useState('12M')

  return (
    <div className="space-y-5">
      {/* Page header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold text-text-primary">Analytics</h1>
          <p className="mt-0.5 text-sm text-text-tertiary">Detailed insights and performance metrics</p>
        </div>
        <TimeRangeSelector selected={timeRange} onChange={setTimeRange} />
      </div>

      {/* Stats cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, index) => (
          <StatCard key={index} stat={stat} />
        ))}
      </div>

      {/* Main charts */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <RevenueChart />
        <UserGrowthChart />
      </div>

      {/* Secondary charts */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <SessionsChart />
        <TrafficSourcesChart />
      </div>

      {/* Top pages table */}
      <TopPagesTable />
    </div>
  )
}
