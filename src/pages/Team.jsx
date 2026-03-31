import { useState } from 'react'
import clsx from 'clsx'

// Mock data for team members
const teamMembers = [
  {
    id: 1,
    name: 'Sarah Chen',
    initials: 'SC',
    role: 'Lead Developer',
    department: 'Engineering',
    email: 'sarah@company.com',
    status: 'online',
    projects: ['E-commerce Platform', 'API Gateway Migration', 'Data Pipeline'],
    tasksCompleted: 124,
    tasksActive: 8,
  },
  {
    id: 2,
    name: 'Mike Johnson',
    initials: 'MJ',
    role: 'Senior Developer',
    department: 'Engineering',
    email: 'mike@company.com',
    status: 'online',
    projects: ['E-commerce Platform', 'API Gateway Migration', 'Infrastructure Upgrade'],
    tasksCompleted: 98,
    tasksActive: 6,
  },
  {
    id: 3,
    name: 'Emily Davis',
    initials: 'ED',
    role: 'UI/UX Designer',
    department: 'Design',
    email: 'emily@company.com',
    status: 'away',
    projects: ['E-commerce Platform', 'Analytics Dashboard', 'Customer Portal', 'Marketing Website'],
    tasksCompleted: 87,
    tasksActive: 5,
  },
  {
    id: 4,
    name: 'Alex Kim',
    initials: 'AK',
    role: 'DevOps Engineer',
    department: 'Operations',
    email: 'alex@company.com',
    status: 'online',
    projects: ['Mobile App Redesign', 'API Gateway Migration', 'Infrastructure Upgrade', 'Data Pipeline'],
    tasksCompleted: 112,
    tasksActive: 7,
  },
  {
    id: 5,
    name: 'Jordan Lee',
    initials: 'JL',
    role: 'Full Stack Developer',
    department: 'Engineering',
    email: 'jordan@company.com',
    status: 'offline',
    projects: ['Mobile App Redesign', 'Analytics Dashboard', 'Infrastructure Upgrade'],
    tasksCompleted: 76,
    tasksActive: 4,
  },
  {
    id: 6,
    name: 'Taylor Smith',
    initials: 'TS',
    role: 'Product Manager',
    department: 'Product',
    email: 'taylor@company.com',
    status: 'online',
    projects: ['E-commerce Platform', 'Customer Portal'],
    tasksCompleted: 65,
    tasksActive: 3,
  },
]

function TeamCard({ member }) {
  const statusColors = {
    online: 'bg-status-success',
    away: 'bg-status-warning',
    offline: 'bg-text-muted',
  }

  return (
    <div className="rounded-xl border border-border-subtle bg-bg-secondary p-5 transition-all duration-200 hover:border-border-default hover:-translate-y-1 hover:shadow-lg hover:shadow-black/20 cursor-pointer group">
      <div className="mb-4 flex items-start gap-4">
        <div className="relative">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-accent-primary to-accent-hover text-base font-medium text-white ring-2 ring-accent-primary/20 transition-all duration-200 group-hover:ring-accent-primary/40 group-hover:scale-105">
            {member.initials}
          </div>
          <div className={clsx(
            'absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-bg-secondary',
            statusColors[member.status]
          )} />
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-base font-semibold text-text-primary">{member.name}</h3>
          <p className="text-xs text-text-secondary/80">{member.role}</p>
          <p className="text-[10px] text-text-muted">{member.department}</p>
        </div>
        <div className="opacity-0 transition-opacity duration-200 group-hover:opacity-100">
          <svg className="h-4 w-4 text-text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </div>
      </div>

      <div className="mb-4 space-y-2.5">
        <div className="flex items-center justify-between text-xs">
          <span className="text-text-muted">Email</span>
          <span className="text-text-secondary/70">{member.email}</span>
        </div>
        <div className="flex items-center justify-between text-xs">
          <span className="text-text-muted">Tasks Completed</span>
          <span className="font-medium text-text-primary">{member.tasksCompleted}</span>
        </div>
        <div className="flex items-center justify-between text-xs">
          <span className="text-text-muted">Active Tasks</span>
          <span className="font-medium text-text-primary">{member.tasksActive}</span>
        </div>
      </div>

      <div>
        <p className="mb-2 text-[10px] font-semibold uppercase tracking-wider text-text-muted">Projects</p>
        <div className="flex flex-wrap gap-1.5">
          {member.projects.slice(0, 3).map((project) => (
            <span
              key={project}
              className="rounded bg-bg-tertiary/70 px-2 py-0.5 text-[10px] text-text-secondary/80"
            >
              {project}
            </span>
          ))}
          {member.projects.length > 3 && (
            <span className="rounded bg-bg-tertiary/50 px-2 py-0.5 text-[10px] text-text-muted/50">
              +{member.projects.length - 3} more
            </span>
          )}
        </div>
      </div>
    </div>
  )
}

function TeamStats({ members }) {
  const online = members.filter((m) => m.status === 'online').length
  const totalTasksCompleted = members.reduce((sum, m) => sum + m.tasksCompleted, 0)
  const departments = [...new Set(members.map((m) => m.department))]

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
      <div className="rounded-xl border border-border-subtle bg-bg-secondary p-4">
        <p className="text-[10px] font-semibold uppercase tracking-widest text-text-muted">Team Size</p>
        <p className="mt-2 text-2xl font-bold text-text-primary">{members.length}</p>
      </div>
      <div className="rounded-xl border border-border-subtle bg-bg-secondary p-4">
        <p className="text-[10px] font-semibold uppercase tracking-widest text-text-muted">Online Now</p>
        <p className="mt-2 text-2xl font-bold text-status-success">{online}</p>
      </div>
      <div className="rounded-xl border border-border-subtle bg-bg-secondary p-4">
        <p className="text-[10px] font-semibold uppercase tracking-widest text-text-muted">Tasks Completed</p>
        <p className="mt-2 text-2xl font-bold text-text-primary">{totalTasksCompleted}</p>
      </div>
      <div className="rounded-xl border border-border-subtle bg-bg-secondary p-4">
        <p className="text-[10px] font-semibold uppercase tracking-widest text-text-muted">Departments</p>
        <p className="mt-2 text-2xl font-bold text-text-primary">{departments.length}</p>
      </div>
    </div>
  )
}

function DepartmentFilter({ selected, onChange, departments }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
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

export default function Team() {
  const [departmentFilter, setDepartmentFilter] = useState('all')
  const departments = [...new Set(teamMembers.map((m) => m.department))]

  const filteredMembers = departmentFilter === 'all'
    ? teamMembers
    : teamMembers.filter((m) => m.department === departmentFilter)

  return (
    <div className="space-y-5">
      {/* Page header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-bold text-text-primary">Team</h1>
          <p className="mt-0.5 text-sm text-text-tertiary">Manage your team members and their roles</p>
        </div>
        <button className="rounded-lg bg-accent-primary px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-accent-hover">
          Invite Member
        </button>
      </div>

      {/* Team stats */}
      <TeamStats members={teamMembers} />

      {/* Department filter */}
      <DepartmentFilter
        selected={departmentFilter}
        onChange={setDepartmentFilter}
        departments={departments}
      />

      {/* Team grid */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {filteredMembers.map((member) => (
          <TeamCard key={member.id} member={member} />
        ))}
      </div>

      {/* Empty state */}
      {filteredMembers.length === 0 && (
        <div className="flex flex-col items-center justify-center rounded-xl border border-border-subtle bg-bg-secondary py-12">
          <svg className="h-12 w-12 text-text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
          </svg>
          <p className="mt-4 text-sm font-medium text-text-primary">No team members found</p>
          <p className="mt-1 text-xs text-text-muted">No members match the selected department</p>
        </div>
      )}
    </div>
  )
}
