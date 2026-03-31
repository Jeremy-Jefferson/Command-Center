import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import clsx from 'clsx'
import { SearchInput } from '../components/ui'

// Mock data for projects
const allProjects = [
  {
    id: 1,
    name: 'E-commerce Platform',
    description: 'Full-stack e-commerce solution with payment integration',
    status: 'active',
    progress: 78,
    priority: 'high',
    team: ['SC', 'MJ', 'ED'],
    dueDate: 'Dec 15, 2024',
    budget: '$45,000',
    spent: '$35,100',
    category: 'Development',
    lastUpdated: '2 hours ago',
  },
  {
    id: 2,
    name: 'Mobile App Redesign',
    description: 'Complete UI/UX overhaul for iOS and Android',
    status: 'active',
    progress: 45,
    priority: 'medium',
    team: ['AK', 'JL'],
    dueDate: 'Jan 20, 2025',
    budget: '$28,000',
    spent: '$12,600',
    category: 'Design',
    lastUpdated: '5 hours ago',
  },
  {
    id: 3,
    name: 'API Gateway Migration',
    description: 'Migrate legacy API to new gateway architecture',
    status: 'at-risk',
    progress: 32,
    priority: 'high',
    team: ['SC', 'AK', 'MJ'],
    dueDate: 'Dec 30, 2024',
    budget: '$35,000',
    spent: '$11,200',
    category: 'Infrastructure',
    lastUpdated: '1 day ago',
  },
  {
    id: 4,
    name: 'Analytics Dashboard',
    description: 'Real-time analytics and reporting dashboard',
    status: 'completed',
    progress: 100,
    priority: 'medium',
    team: ['ED', 'JL'],
    dueDate: 'Nov 30, 2024',
    budget: '$22,000',
    spent: '$21,500',
    category: 'Development',
    lastUpdated: '3 days ago',
  },
  {
    id: 5,
    name: 'Customer Portal',
    description: 'Self-service portal for customer account management',
    status: 'active',
    progress: 62,
    priority: 'medium',
    team: ['SC', 'ED'],
    dueDate: 'Jan 15, 2025',
    budget: '$32,000',
    spent: '$19,840',
    category: 'Development',
    lastUpdated: '6 hours ago',
  },
  {
    id: 6,
    name: 'Infrastructure Upgrade',
    description: 'Cloud infrastructure modernization and optimization',
    status: 'at-risk',
    progress: 25,
    priority: 'high',
    team: ['AK', 'MJ', 'JL'],
    dueDate: 'Dec 20, 2024',
    budget: '$50,000',
    spent: '$12,500',
    category: 'Infrastructure',
    lastUpdated: '12 hours ago',
  },
  {
    id: 7,
    name: 'Marketing Website',
    description: 'New marketing website with CMS integration',
    status: 'completed',
    progress: 100,
    priority: 'low',
    team: ['ED'],
    dueDate: 'Oct 30, 2024',
    budget: '$15,000',
    spent: '$14,200',
    category: 'Design',
    lastUpdated: '1 week ago',
  },
  {
    id: 8,
    name: 'Data Pipeline',
    description: 'ETL pipeline for business intelligence',
    status: 'active',
    progress: 55,
    priority: 'medium',
    team: ['SC', 'AK'],
    dueDate: 'Jan 30, 2025',
    budget: '$38,000',
    spent: '$20,900',
    category: 'Infrastructure',
    lastUpdated: '3 hours ago',
  },
]

function ProjectCard({ project }) {
  const statusColors = {
    active: 'bg-status-success/10 text-status-success font-semibold',
    'at-risk': 'bg-status-warning/10 text-status-warning font-semibold',
    completed: 'bg-accent-subtle text-accent-primary font-semibold',
  }

  const priorityBadges = {
    high: 'bg-status-error/5 text-status-error/80 border-status-error/10',
    medium: 'bg-status-warning/5 text-status-warning/80 border-status-warning/10',
    low: 'bg-bg-elevated text-text-muted/70 border-border-subtle',
  }

  const categoryIcons = {
    Development: '⚡',
    Design: '🎨',
    Infrastructure: '☁️',
  }

  const budgetUsed = Math.round((parseInt(project.spent.replace(/[$,]/g, '')) / parseInt(project.budget.replace(/[$,]/g, ''))) * 100)

  return (
    <div className="rounded-xl border border-border-subtle bg-bg-secondary p-5 transition-all duration-200 hover:border-border-default hover:-translate-y-1 hover:shadow-lg group cursor-pointer">
      <div className="mb-4 flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-lg">{categoryIcons[project.category]}</span>
            <span className="text-[10px] font-medium text-text-muted uppercase tracking-wide">{project.category}</span>
          </div>
          <h3 className="text-sm font-semibold text-text-primary group-hover:text-accent-primary transition-colors">{project.name}</h3>
          <p className="mt-1 text-xs text-text-muted line-clamp-2">{project.description}</p>
        </div>
        <span className={clsx('rounded px-2 py-1 text-[10px] font-medium', statusColors[project.status])}>
          {project.status}
        </span>
      </div>

      <div className="mb-4">
        <div className="mb-2 flex items-center justify-between">
          <span className="text-[10px] text-text-muted">Progress</span>
          <span className="text-[10px] font-semibold text-text-primary">{project.progress}%</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-bg-elevated">
          <div
            className={clsx(
              "h-full rounded-full transition-all duration-500",
              project.progress === 100 ? 'bg-status-success' : 'bg-gradient-to-r from-accent-primary to-accent-hover'
            )}
            style={{ width: `${project.progress}%` }}
          />
        </div>
      </div>

      <div className="mb-4 grid grid-cols-2 gap-3 text-xs">
        <div className="rounded-lg bg-bg-tertiary p-2">
          <span className="text-text-muted block text-[10px]">Budget</span>
          <span className="font-semibold text-text-primary">{project.budget}</span>
        </div>
        <div className="rounded-lg bg-bg-tertiary p-2">
          <span className="text-text-muted block text-[10px]">Spent</span>
          <span className="font-semibold text-text-primary">{project.spent}</span>
        </div>
      </div>

      <div className="mb-4">
        <div className="flex items-center justify-between text-[10px] mb-1">
          <span className="text-text-muted">Budget Used</span>
          <span className={clsx(
            'font-semibold',
            budgetUsed > 90 ? 'text-status-error' : budgetUsed > 70 ? 'text-status-warning' : 'text-status-success'
          )}>{budgetUsed}%</span>
        </div>
        <div className="h-1 overflow-hidden rounded-full bg-bg-elevated">
          <div
            className={clsx(
              "h-full rounded-full transition-all duration-500",
              budgetUsed > 90 ? 'bg-status-error' : budgetUsed > 70 ? 'bg-status-warning' : 'bg-status-success'
            )}
            style={{ width: `${budgetUsed}%` }}
          />
        </div>
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-border-subtle">
        <div className="flex items-center gap-2">
          <div className="flex -space-x-2">
            {project.team.slice(0, 3).map((member, idx) => (
              <div
                key={idx}
                className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-bg-secondary bg-gradient-to-br from-accent-primary to-accent-hover text-[9px] font-medium text-white"
              >
                {member}
              </div>
            ))}
            {project.team.length > 3 && (
              <div className="flex h-6 w-6 items-center justify-center rounded-full border-2 border-bg-secondary bg-bg-tertiary text-[9px] font-medium text-text-muted">
                +{project.team.length - 3}
              </div>
            )}
          </div>
          <span className="text-[10px] text-text-muted">{project.team.length} members</span>
        </div>
        <div className="flex items-center gap-3">
          <span className={clsx('rounded px-1.5 py-0.5 text-[10px] font-medium border', priorityBadges[project.priority])}>
            {project.priority}
          </span>
          <span className="text-[10px] text-text-muted">Due: {project.dueDate}</span>
        </div>
      </div>

      <div className="mt-3 pt-3 border-t border-border-subtle flex items-center justify-between">
        <span className="text-[10px] text-text-muted">Updated {project.lastUpdated}</span>
        <div className="flex gap-1">
          <button className="p-1 rounded text-text-muted hover:text-accent-primary hover:bg-accent-subtle transition-colors">
            <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.5h3m1 3H9a1 1 0 01-1-1v-4a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1z" />
            </svg>
          </button>
          <button className="p-1 rounded text-text-muted hover:text-accent-primary hover:bg-accent-subtle transition-colors">
            <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01M12 6a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2zm0 7a1 1 0 110-2 1 1 0 010 2z" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}

function FilterTabs({ selected, onChange }) {
  const tabs = [
    { id: 'all', label: 'All Projects', count: allProjects.length },
    { id: 'active', label: 'Active', count: allProjects.filter(p => p.status === 'active').length },
    { id: 'completed', label: 'Completed', count: allProjects.filter(p => p.status === 'completed').length },
    { id: 'at-risk', label: 'At Risk', count: allProjects.filter(p => p.status === 'at-risk').length },
  ]

  return (
    <div className="flex items-center gap-1 rounded-lg bg-bg-tertiary p-1">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          onClick={() => onChange(tab.id)}
          className={clsx(
            'rounded-md px-3 py-1.5 text-xs font-medium transition-all duration-150 flex items-center gap-2',
            selected === tab.id
              ? 'bg-accent-primary text-white shadow-sm'
              : 'text-text-secondary hover:text-text-primary'
          )}
        >
          {tab.label}
          <span className={clsx(
            'text-[10px] px-1.5 py-0.5 rounded-full',
            selected === tab.id ? 'bg-white/20' : 'bg-bg-elevated'
          )}>
            {tab.count}
          </span>
        </button>
      ))}
    </div>
  )
}

function SortDropdown({ value, onChange }) {
  const options = [
    { value: 'name', label: 'Name' },
    { value: 'progress', label: 'Progress' },
    { value: 'dueDate', label: 'Due Date' },
    { value: 'priority', label: 'Priority' },
    { value: 'budget', label: 'Budget' },
  ]

  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="rounded-lg border border-border-subtle bg-bg-secondary px-3 py-2 text-xs text-text-primary focus:border-accent-primary focus:outline-none focus:ring-1 focus:ring-accent-primary"
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          Sort by: {option.label}
        </option>
      ))}
    </select>
  )
}

function ProjectStats({ projects }) {
  const active = projects.filter((p) => p.status === 'active').length
  const completed = projects.filter((p) => p.status === 'completed').length
  const atRisk = projects.filter((p) => p.status === 'at-risk').length
  const totalBudget = projects.reduce((sum, p) => sum + parseInt(p.budget.replace(/[$,]/g, '')), 0)
  const totalSpent = projects.reduce((sum, p) => sum + parseInt(p.spent.replace(/[$,]/g, '')), 0)

  return (
    <div className="grid grid-cols-2 gap-4 sm:grid-cols-5">
      <div className="rounded-xl border border-border-subtle bg-bg-secondary p-4 hover:border-border-default transition-colors">
        <p className="text-[10px] font-semibold uppercase tracking-widest text-text-muted">Total Projects</p>
        <p className="mt-2 text-2xl font-bold text-text-primary">{projects.length}</p>
      </div>
      <div className="rounded-xl border border-border-subtle bg-bg-secondary p-4 hover:border-border-default transition-colors">
        <p className="text-[10px] font-semibold uppercase tracking-widest text-text-muted">Active</p>
        <p className="mt-2 text-2xl font-bold text-status-success">{active}</p>
      </div>
      <div className="rounded-xl border border-border-subtle bg-bg-secondary p-4 hover:border-border-default transition-colors">
        <p className="text-[10px] font-semibold uppercase tracking-widest text-text-muted">Completed</p>
        <p className="mt-2 text-2xl font-bold text-accent-primary">{completed}</p>
      </div>
      <div className="rounded-xl border border-border-subtle bg-bg-secondary p-4 hover:border-border-default transition-colors">
        <p className="text-[10px] font-semibold uppercase tracking-widest text-text-muted">At Risk</p>
        <p className="mt-2 text-2xl font-bold text-status-warning">{atRisk}</p>
      </div>
      <div className="rounded-xl border border-border-subtle bg-bg-secondary p-4 hover:border-border-default transition-colors">
        <p className="text-[10px] font-semibold uppercase tracking-widest text-text-muted">Budget Utilization</p>
        <p className="mt-2 text-2xl font-bold text-text-primary">{Math.round((totalSpent / totalBudget) * 100)}%</p>
      </div>
    </div>
  )
}

export default function Projects() {
  const [filter, setFilter] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState('name')

  const filteredAndSortedProjects = useMemo(() => {
    let result = filter === 'all'
      ? allProjects
      : allProjects.filter((p) => p.status === filter)

    // Apply search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      result = result.filter(p => 
        p.name.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query)
      )
    }

    // Apply sorting
    result = [...result].sort((a, b) => {
      switch (sortBy) {
        case 'name':
          return a.name.localeCompare(b.name)
        case 'progress':
          return b.progress - a.progress
        case 'dueDate':
          return new Date(a.dueDate) - new Date(b.dueDate)
        case 'priority': {
          const priorityOrder = { high: 0, medium: 1, low: 2 }
          return priorityOrder[a.priority] - priorityOrder[b.priority]
        }
        case 'budget':
          return parseInt(b.budget.replace(/[$,]/g, '')) - parseInt(a.budget.replace(/[$,]/g, ''))
        default:
          return 0
      }
    })

    return result
  }, [filter, searchQuery, sortBy])

  return (
    <div className="space-y-6">
      {/* Page header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-text-primary">Projects</h1>
          <p className="mt-1 text-sm text-text-tertiary">Manage and track all your projects</p>
        </div>
        <button className="rounded-lg bg-accent-primary px-4 py-2.5 text-xs font-medium text-white transition-colors hover:bg-accent-hover flex items-center gap-2">
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          New Project
        </button>
      </div>

      {/* Project stats */}
      <ProjectStats projects={allProjects} />

      {/* Search and filter bar */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex-1 max-w-md">
          <SearchInput
            placeholder="Search projects..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
        <div className="flex items-center gap-3">
          <SortDropdown value={sortBy} onChange={setSortBy} />
          <FilterTabs selected={filter} onChange={setFilter} />
        </div>
      </div>

      {/* Projects grid */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        {filteredAndSortedProjects.map((project) => (
          <Link key={project.id} to={`/projects/${project.id}`} className="block">
            <ProjectCard project={project} />
          </Link>
        ))}
      </div>

      {/* Empty state */}
      {filteredAndSortedProjects.length === 0 && (
        <div className="flex flex-col items-center justify-center rounded-xl border border-border-subtle bg-bg-secondary py-16">
          <div className="h-16 w-16 rounded-full bg-bg-tertiary flex items-center justify-center mb-4">
            <svg className="h-8 w-8 text-text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
          <p className="text-sm font-medium text-text-primary">No projects found</p>
          <p className="mt-1 text-xs text-text-muted">
            {searchQuery ? `No projects match "${searchQuery}"` : 'No projects match the selected filter'}
          </p>
          {searchQuery && (
            <button 
              onClick={() => setSearchQuery('')}
              className="mt-4 text-xs text-accent-primary hover:text-accent-hover"
            >
              Clear search
            </button>
          )}
        </div>
      )}
    </div>
  )
}
