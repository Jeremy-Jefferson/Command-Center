import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import clsx from 'clsx'
import { Card, Button, StatusBadge, ProgressBar, Tabs } from '../components/ui'
import { projectDetails, projectMilestones, projectTasks, projectFiles, projectActivity } from '../data/projectDetails'

const priorityColors = {
  high: 'bg-status-error/10 text-status-error',
  medium: 'bg-status-warning/10 text-status-warning',
  low: 'bg-status-success/10 text-status-success'
}

function Breadcrumb({ projectName }) {
  return (
    <nav className="flex items-center gap-2 text-sm text-text-muted mb-6">
      <Link to="/projects" className="hover:text-accent-primary transition-colors flex items-center gap-1">
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
        Projects
      </Link>
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
      </svg>
      <span className="text-text-primary font-medium">{projectName}</span>
    </nav>
  )
}

function MetricCard({ label, value, change, changeType }) {
  const icons = {
    progress: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
      </svg>
    ),
    budget: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    team: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
    tasks: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
      </svg>
    ),
    risk: (
      <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
      </svg>
    )
  }

  return (
    <div className="rounded-xl border border-border-subtle bg-bg-secondary p-5 group hover:border-border-default hover:shadow-lg transition-all">
      <div className="flex items-start justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 flex items-center justify-center rounded-lg bg-accent-subtle text-accent-primary group-hover:bg-accent-primary/20 transition-colors">
            {icons[label.toLowerCase()] || '📈'}
          </div>
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-widest text-text-muted">{label}</p>
            <p className="text-2xl font-bold text-text-primary mt-1">{value}</p>
          </div>
        </div>
      </div>
      {change && (
        <div className="flex items-center gap-2 text-sm">
          <span className={clsx('font-semibold', changeType === 'positive' ? 'text-status-success' : 'text-status-error')}>
            {change}
          </span>
          <span className="text-[10px] text-text-muted">this month</span>
        </div>
      )}
    </div>
  )
}

function MilestoneCard({ milestone, index }) {
  const statusStyles = {
    completed: 'bg-status-success/10 text-status-success border-status-success/20',
    active: 'bg-accent-primary/10 text-accent-primary border-accent-primary/20',
    pending: 'bg-bg-tertiary text-text-muted border-border-subtle'
  }

  return (
    <div className={clsx(
      'rounded-lg border p-4 flex items-center gap-4 cursor-pointer group hover:shadow-md transition-all',
      statusStyles[milestone.status],
      milestone.status === 'completed' && 'opacity-75',
      milestone.status === 'active' && 'shadow-sm'
    )}>
      <div className="flex-shrink-0 relative">
        {milestone.status === 'completed' ? (
          <div className="h-8 w-8 rounded-full bg-status-success flex items-center justify-center">
            <svg className="h-4 w-4 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
            </svg>
          </div>
        ) : milestone.status === 'active' ? (
          <div className="h-8 w-8 rounded-full border-2 border-accent-primary flex items-center justify-center animate-pulse">
            <div className="h-3 w-3 rounded-full bg-accent-primary" />
          </div>
        ) : (
          <div className="h-8 w-8 rounded-full border-2 border-border-subtle flex items-center justify-center">
            <span className="text-xs font-medium text-text-muted">{index + 1}</span>
          </div>
        )}
        {index < 5 && (
          <div className="absolute top-8 left-1/2 w-0.5 h-4 bg-border-subtle -translate-x-1/2" />
        )}
      </div>
      <div className="flex-1 min-w-0">
        <h4 className="font-medium text-text-primary">{milestone.name}</h4>
        <p className="text-xs text-text-muted mt-0.5">Due {milestone.due}</p>
      </div>
      {milestone.status === 'active' && (
        <span className="text-[10px] font-medium text-accent-primary bg-accent-subtle px-2 py-1 rounded-full">
          In Progress
        </span>
      )}
    </div>
  )
}

function TeamMemberCard({ member }) {
  const workloadColors = {
    high: 'bg-status-error',
    medium: 'bg-status-warning',
    low: 'bg-status-success'
  }

  return (
    <div className="flex items-center gap-4 p-4 rounded-xl border border-border-subtle bg-bg-tertiary hover:bg-bg-secondary hover:border-border-default hover:-translate-y-1 hover:shadow-lg transition-all duration-200 group cursor-pointer">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-accent-primary to-accent-hover text-sm font-semibold text-white shadow-lg">
        {member.initials}
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-semibold text-text-primary truncate">{member.name}</p>
        <p className="text-xs text-text-muted truncate">{member.role}</p>
      </div>
      <div className="flex flex-col items-end gap-1">
        <span className="text-[10px] text-text-muted">Workload</span>
        <div className="h-2 w-16 bg-bg-elevated rounded-full overflow-hidden">
          <div className={clsx("h-full rounded-full", workloadColors[member.workload || 'medium'])} style={{width: '75%'}} />
        </div>
      </div>
    </div>
  )
}

function TaskRow({ task }) {
  const statusColors = {
    'in-progress': 'bg-accent-primary/10 text-accent-primary',
    completed: 'bg-status-success/10 text-status-success',
    pending: 'bg-text-muted/10 text-text-muted'
  }

  const priorityColors = {
    high: 'text-status-error',
    medium: 'text-status-warning',
    low: 'text-status-success'
  }

  return (
    <div className="flex items-center gap-4 p-4 border-b border-border-subtle last:border-b-0 hover:bg-bg-tertiary group transition-colors rounded-lg">
      <div className="flex-shrink-0">
        <input 
          type="checkbox" 
          checked={task.status === 'completed'}
          className="h-4 w-4 rounded border-border-subtle text-accent-primary focus:ring-accent-primary cursor-pointer"
          readOnly
        />
      </div>
      <div className="flex-1 min-w-0">
        <p className={clsx(
          "font-medium text-sm group-hover:text-accent-primary transition-colors",
          task.status === 'completed' ? 'text-text-muted line-through' : 'text-text-primary'
        )}>
          {task.name}
        </p>
      </div>
      <div className="flex items-center gap-3 text-xs">
        <span className={clsx('px-2 py-1 rounded-full font-medium', statusColors[task.status])}>
          {task.status.replace('-', ' ')}
        </span>
        <span className={clsx('font-medium px-2 py-1 rounded-full border', priorityColors[task.priority])}>
          {task.priority}
        </span>
        <div className="flex items-center gap-1 text-text-muted">
          <div className="h-5 w-5 rounded-full bg-gradient-to-br from-accent-primary to-accent-hover flex items-center justify-center text-[9px] font-medium text-white">
            {task.assignee}
          </div>
        </div>
        <span className="text-text-muted">{task.due}</span>
      </div>
    </div>
  )
}

function FileRow({ file }) {
  const fileIcons = {
    figma: { icon: '🎨', color: 'bg-purple-500/10 text-purple-500' },
    pdf: { icon: '📄', color: 'bg-red-500/10 text-red-500' },
    docx: { icon: '📝', color: 'bg-blue-500/10 text-blue-500' },
    sql: { icon: '🗄️', color: 'bg-green-500/10 text-green-500' },
    zip: { icon: '📦', color: 'bg-yellow-500/10 text-yellow-500' }
  }

  const fileInfo = fileIcons[file.type] || { icon: '📎', color: 'bg-gray-500/10 text-gray-500' }

  return (
    <div className="flex items-center gap-4 p-4 hover:bg-bg-tertiary rounded-xl transition-colors cursor-pointer group border border-transparent hover:border-border-subtle">
      <div className={clsx("flex h-12 w-12 items-center justify-center rounded-xl transition-colors", fileInfo.color)}>
        <span className="text-xl">{fileInfo.icon}</span>
      </div>
      <div className="flex-1 min-w-0">
        <p className="font-semibold text-sm text-text-primary truncate">{file.name}</p>
        <p className="text-xs text-text-muted truncate">by {file.uploadedBy} · {file.date} · {file.size}</p>
      </div>
      <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
        <button className="p-2 rounded-lg text-text-muted hover:bg-accent-primary/10 hover:text-accent-primary transition-colors">
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
        </button>
        <button className="p-2 rounded-lg text-text-muted hover:bg-accent-primary/10 hover:text-accent-primary transition-colors">
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
          </svg>
        </button>
      </div>
    </div>
  )
}

function ActivityItem({ activity }) {
  const typeColors = {
    deployment: { bg: 'bg-accent-primary', icon: '🚀' },
    code: { bg: 'bg-status-info', icon: '💻' },
    create: { bg: 'bg-status-success', icon: '✨' },
    update: { bg: 'bg-status-warning', icon: '🔄' },
    task: { bg: 'bg-accent-primary', icon: '✅' },
    milestone: { bg: 'bg-accent-primary', icon: '🎯' },
    upload: { bg: 'bg-status-info', icon: '📁' },
    design: { bg: 'bg-status-warning', icon: '🎨' }
  }

  const typeInfo = typeColors[activity.type] || { bg: 'bg-text-muted', icon: '📌' }

  return (
    <div className="flex items-start gap-4 py-4 border-b border-border-subtle first:pt-0 last:border-b-0 hover:bg-bg-tertiary px-2 rounded-lg transition-colors">
      <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-accent-primary to-accent-hover text-sm font-medium text-white shadow-md">
        {activity.avatar}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm text-text-primary">
          <span className="font-semibold">{activity.user}</span>{' '}
          <span className="text-text-secondary">{activity.action}</span>{' '}
          <span className="font-medium text-accent-primary">{activity.target}</span>
        </p>
        <div className="flex items-center gap-2 mt-1">
          <span className="text-[10px] text-text-muted">{activity.time}</span>
          <div className={clsx('h-1.5 w-1.5 rounded-full', typeInfo.bg)} />
        </div>
      </div>
      <div className="flex-shrink-0 text-lg">
        {typeInfo.icon}
      </div>
    </div>
  )
}

export default function ProjectDetail() {
  const { id } = useParams()
  const project = projectDetails[id]
  const [activeTab, setActiveTab] = useState('overview')

  if (!project) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px] rounded-xl border border-border-subtle bg-bg-secondary p-12">
        <div className="h-20 w-20 rounded-full bg-bg-tertiary flex items-center justify-center mb-4">
          <svg className="h-10 w-10 text-text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v10a2 2 0 002 2h8a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012 2m0 0h2a2 2 0 012 2v9" />
          </svg>
        </div>
        <h2 className="text-xl font-bold text-text-primary mb-2">Project not found</h2>
        <p className="text-sm text-text-tertiary mb-6">The project you're looking for doesn't exist.</p>
        <Link to="/projects">
          <Button>Back to Projects</Button>
        </Link>
      </div>
    )
  }

  const tabs = [
    {
      id: 'overview',
      label: 'Overview',
      icon: (
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
        </svg>
      ),
      content: (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Project Overview */}
          <Card className="lg:col-span-1">
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center gap-2">
                <svg className="h-5 w-5 text-accent-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Project Overview
              </h3>
              <p className="text-sm text-text-secondary mb-6 leading-relaxed">{project.description}</p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-lg bg-bg-tertiary">
                <p className="text-[10px] text-text-muted uppercase font-semibold tracking-wide mb-1">Phase</p>
                <p className="text-sm font-bold text-text-primary">{project.phase}</p>
              </div>
              <div className="p-4 rounded-lg bg-bg-tertiary">
                <p className="text-[10px] text-text-muted uppercase font-semibold tracking-wide mb-1">Launch Target</p>
                <p className="text-sm font-bold text-text-primary">{project.launchTarget}</p>
              </div>
              <div className="p-4 rounded-lg bg-bg-tertiary">
                <p className="text-[10px] text-text-muted uppercase font-semibold tracking-wide mb-1">Client</p>
                <p className="text-sm font-bold text-text-primary">{project.client}</p>
              </div>
              <div className="p-4 rounded-lg bg-bg-tertiary">
                <p className="text-[10px] text-text-muted uppercase font-semibold tracking-wide mb-1">Due Date</p>
                <p className="text-sm font-bold text-text-primary">{project.dueDate}</p>
              </div>
            </div>
          </Card>

          {/* Progress & Milestones */}
          <div className="space-y-6">
            <Card>
              <h3 className="text-lg font-semibold text-text-primary mb-4 flex items-center gap-2">
                <svg className="h-5 w-5 text-accent-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Milestones
              </h3>
              <div className="space-y-3">
                {projectMilestones[id]?.map((milestone, index) => (
                  <MilestoneCard key={milestone.name} milestone={milestone} index={index} />
                ))}
              </div>
            </Card>
          </div>
        </div>
      )
    },
    {
      id: 'tasks',
      label: 'Tasks',
      icon: (
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
        </svg>
      ),
      content: (
        <Card>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-text-primary">Tasks</h3>
              <p className="text-sm text-text-muted mt-1">{project.tasksCompleted} of {project.totalTasks} completed</p>
            </div>
            <Button size="sm" className="flex items-center gap-2">
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              New Task
            </Button>
          </div>
          <div className="space-y-1 max-h-[500px] overflow-y-auto">
            {projectTasks[id]?.map((task) => (
              <TaskRow key={task.id} task={task} />
            ))}
          </div>
        </Card>
      )
    },
    {
      id: 'activity',
      label: 'Activity',
      icon: (
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
      content: (
        <Card>
          <h3 className="text-lg font-semibold text-text-primary mb-6 flex items-center gap-2">
            <svg className="h-5 w-5 text-accent-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Recent Activity
          </h3>
          <div className="space-y-2 max-h-[500px] overflow-y-auto">
            {projectActivity[id]?.map((activity) => (
              <ActivityItem key={activity.id} activity={activity} />
            ))}
          </div>
        </Card>
      )
    },
    {
      id: 'files',
      label: 'Files',
      icon: (
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
        </svg>
      ),
      content: (
        <Card>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h3 className="text-lg font-semibold text-text-primary">Files & Resources</h3>
              <p className="text-sm text-text-muted mt-1">{projectFiles[id]?.length || 0} files</p>
            </div>
            <Button size="sm" variant="secondary" className="flex items-center gap-2">
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
              </svg>
              Upload File
            </Button>
          </div>
          <div className="space-y-2">
            {projectFiles[id]?.map((file) => (
              <FileRow key={file.id} file={file} />
            ))}
          </div>
        </Card>
      )
    }
  ]

  return (
    <div className="space-y-6">
      {/* Breadcrumb */}
      <Breadcrumb projectName={project.name} />

      {/* Hero Header */}
      <div className="bg-gradient-to-br from-bg-secondary via-bg-secondary to-accent-subtle/20 border border-border-subtle rounded-2xl p-10 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-accent-primary/5 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-accent-primary/5 rounded-full translate-y-1/2 -translate-x-1/2" />
        
        <div className="relative flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-5">
              <h1 className="text-4xl font-bold text-text-primary">{project.name}</h1>
              <StatusBadge status={project.status} size="lg" />
              <span className={clsx('px-3 py-1 rounded-full text-xs font-semibold border', priorityColors[project.priority])}>
                {project.priority} priority
              </span>
            </div>
            <p className="text-lg text-text-secondary mb-8 max-w-2xl leading-relaxed">{project.description}</p>
            <div className="flex flex-wrap items-center gap-4 text-sm mb-10">
              <div className="flex items-center gap-2">
                <svg className="h-4 w-4 text-text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span>Due {project.dueDate}</span>
              </div>
              <div className="h-px w-6 bg-border-subtle" />
              <div className="flex items-center gap-2">
                <svg className="h-4 w-4 text-text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
                <span>Team of {project.teamSize}</span>
              </div>
              <div className="h-px w-6 bg-border-subtle" />
              <div className="flex items-center gap-2">
                <svg className="h-4 w-4 text-text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>Budget: ${project.budget}</span>
              </div>
            </div>
            <div className="flex gap-3">
              <Button className="flex items-center gap-2">
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
                Edit Project
              </Button>
              <Button variant="secondary" className="flex items-center gap-2">
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                </svg>
                Share
              </Button>
              <Button variant="ghost" size="sm" className="flex items-center gap-2">
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                </svg>
                Export
              </Button>
            </div>
          </div>
          <div className="flex flex-col gap-6 min-w-0 lg:w-80">
            <div className="flex-1 p-8 rounded-xl bg-bg-tertiary border border-border-subtle shadow-sm">
              <div className="mb-5 flex items-center justify-between">
                <span className="text-sm font-medium text-text-secondary">Overall Progress</span>
                <span className="text-2xl font-bold text-text-primary">{project.progress}%</span>
              </div>
              <ProgressBar value={project.progress} className="h-4" />
              <div className="mt-5 flex items-center justify-between text-xs text-text-muted">
                <span>{project.tasksCompleted} tasks completed</span>
                <span>{project.totalTasks - project.tasksCompleted} remaining</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Summary Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-5">
        <MetricCard label="Progress" value={`${project.progress}%`} change="+12%" changeType="positive" />
        <MetricCard label="Budget" value={`${project.budgetUsed}%`} change="-3%" changeType="negative" />
        <MetricCard label="Team" value={project.teamSize} />
        <MetricCard label="Tasks" value={`${project.tasksCompleted}/${project.totalTasks}`} />
        <MetricCard label="Risk" value={project.riskLevel || 'Medium'} />
      </div>

      {/* Assigned Team */}
      <Card>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-text-primary flex items-center gap-2">
            <svg className="h-5 w-5 text-accent-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
            </svg>
            Assigned Team ({project.team.length})
          </h3>
          <Button variant="ghost" size="sm">Manage Team</Button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {project.team.map((member) => (
            <TeamMemberCard key={member.id} member={member} />
          ))}
        </div>
      </Card>

      {/* Main Tabs */}
      <Tabs tabs={tabs} defaultTab={activeTab} onTabChange={setActiveTab} />
    </div>
  )
}
