// User types
export interface User {
  id: string
  name: string
  email: string
  role: 'Admin' | 'User' | 'Viewer'
  avatar?: string
  status: 'online' | 'away' | 'offline'
}

// Project types
export interface Project {
  id: string
  name: string
  description: string
  status: 'active' | 'completed' | 'at-risk'
  progress: number
  priority: 'high' | 'medium' | 'low'
  team: string[]
  dueDate: string
  budget: string
  spent: string
  category: 'Development' | 'Design' | 'Infrastructure'
  lastUpdated: string
}

// Team member types
export interface TeamMember {
  id: string
  name: string
  initials: string
  role: string
  department: string
  email: string
  status: 'online' | 'away' | 'offline'
  projects: string[]
  tasksCompleted: number
  tasksActive: number
}

// KPI types
export interface KPIStat {
  id: string
  label: string
  value: string
  change: string
  changeType: 'positive' | 'negative'
  icon: string
}

// Revenue data types
export interface RevenueData {
  month: string
  revenue: number
  users: number
}

// Activity types
export interface Activity {
  id: string
  user: string
  action: string
  target: string
  time: string
  avatar: string
  type: 'deployment' | 'code' | 'create' | 'update' | 'issue'
}

// Alert types
export interface Alert {
  id: string
  type: 'warning' | 'error' | 'info' | 'success'
  title: string
  message: string
  time: string
}

// Transaction types
export interface Transaction {
  id: string
  customer: string
  email: string
  amount: string
  status: 'completed' | 'pending' | 'failed'
  date: string
}

// Invoice types
export interface Invoice {
  id: string
  date: string
  amount: string
  status: 'paid' | 'pending' | 'failed'
}

// Analytics types
export interface AnalyticsStat {
  label: string
  value: string
  change: string
  changeType: 'positive' | 'negative'
}

export interface TrafficSource {
  name: string
  value: number
  color: string
}

export interface TopPage {
  page: string
  views: number
  bounce: string
}

// Settings types
export interface ProfileData {
  fullName: string
  email: string
  role: string
  title: string
}

export interface WorkspaceData {
  workspaceName: string
  teamSize: string
  timezone: string
  region: string
  defaultView: string
}

export interface NotificationSettings {
  emailSummary: boolean
  pushNotifications: boolean
  projectUpdates: boolean
  billingAlerts: boolean
  teamActivity: boolean
  marketingEmails: boolean
}

export interface SecuritySettings {
  twoFactorAuth: boolean
  newDeviceAlerts: boolean
}

// UI Component types
export interface ButtonProps {
  children: React.ReactNode
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost'
  size?: 'sm' | 'md' | 'lg'
  className?: string
  disabled?: boolean
  onClick?: () => void
  type?: 'button' | 'submit' | 'reset'
  ariaLabel?: string
}

export interface CardProps {
  children: React.ReactNode
  className?: string
  padding?: 'none' | 'sm' | 'md' | 'lg'
  hover?: boolean
}

export interface IconProps {
  name: string
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl'
  className?: string
}

export interface TableProps {
  columns: TableColumn[]
  data: any[]
  sortBy?: string
  sortOrder?: 'asc' | 'desc'
  onSort?: (key: string) => void
  onRowClick?: (row: any) => void
  emptyMessage?: string
  emptyIcon?: string
  className?: string
}

export interface TableColumn {
  key: string
  label: string
  sortable?: boolean
  align?: 'left' | 'center' | 'right'
  render?: (row: any) => React.ReactNode
}

export interface FilterTab {
  id: string
  label: string
  count?: number
}

export interface SortOption {
  value: string
  label: string
}

// Toast types
export interface Toast {
  id: number
  type: 'success' | 'error' | 'warning' | 'info'
  title?: string
  message?: string
  duration?: number
}

// Confirm dialog types
export interface ConfirmDialogProps {
  isOpen: boolean
  onClose: () => void
  onConfirm: () => void
  title: string
  message: string
  confirmText?: string
  cancelText?: string
  variant?: 'danger' | 'warning' | 'info' | 'success'
  isLoading?: boolean
}

// Store types
export interface AppState {
  sidebarOpen: boolean
  theme: 'dark' | 'light'
  preferences: UserPreferences
  loading: Record<string, boolean>
  errors: Record<string, string | null>
  searchQuery: string
  filters: Record<string, any>
  sortBy: string
  pagination: PaginationState
  selectedItems: any[]
  modal: ModalState | null
  toasts: Toast[]
}

export interface UserPreferences {
  defaultView: string
  timezone: string
  notifications: NotificationSettings
}

export interface PaginationState {
  page: number
  pageSize: number
  total: number
}

export interface ModalState {
  type: string
  data?: any
}

// Validation types
export interface ValidationRule {
  (value: any): string | null
}

export interface ValidationRules {
  [key: string]: ValidationRule[]
}

export interface ValidationResult {
  isValid: boolean
  errors: Record<string, string | null>
}

// Keyboard shortcut types
export interface KeyboardShortcut {
  key: string
  ctrl?: boolean
  shift?: boolean
  alt?: boolean
  meta?: boolean
  handler: (event: KeyboardEvent) => void
  preventDefault?: boolean
  description?: string
}
