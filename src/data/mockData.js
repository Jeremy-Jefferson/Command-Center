// KPI Stats
export const kpiStats = [
  {
    id: 'revenue',
    label: 'Total Revenue',
    value: '$124,563',
    change: '+12.5%',
    changeType: 'positive',
    icon: 'currency',
  },
  {
    id: 'users',
    label: 'Active Users',
    value: '8,942',
    change: '+8.2%',
    changeType: 'positive',
    icon: 'users',
  },
  {
    id: 'projects',
    label: 'Active Projects',
    value: '24',
    change: '+3',
    changeType: 'positive',
    icon: 'folder',
  },
  {
    id: 'conversion',
    label: 'Conversion Rate',
    value: '3.24%',
    change: '-0.4%',
    changeType: 'negative',
    icon: 'chart',
  },
]

// Revenue data for chart
export const revenueData = [
  { month: 'Jan', revenue: 65000, users: 4200 },
  { month: 'Feb', revenue: 72000, users: 4800 },
  { month: 'Mar', revenue: 68000, users: 5100 },
  { month: 'Apr', revenue: 85000, users: 5800 },
  { month: 'May', revenue: 92000, users: 6200 },
  { month: 'Jun', revenue: 88000, users: 6800 },
  { month: 'Jul', revenue: 95000, users: 7200 },
  { month: 'Aug', revenue: 102000, users: 7800 },
  { month: 'Sep', revenue: 98000, users: 8100 },
  { month: 'Oct', revenue: 115000, users: 8400 },
  { month: 'Nov', revenue: 124563, users: 8942 },
  { month: 'Dec', revenue: 132000, users: 9200 },
]

// Recent activity
export const recentActivity = [
  {
    id: 1,
    user: 'Sarah Chen',
    action: 'deployed',
    target: 'Production v2.4.1',
    time: '2 minutes ago',
    avatar: 'SC',
    type: 'deployment',
  },
  {
    id: 2,
    user: 'Mike Johnson',
    action: 'merged PR',
    target: '#1247 - Fix auth flow',
    time: '15 minutes ago',
    avatar: 'MJ',
    type: 'code',
  },
  {
    id: 3,
    user: 'Emily Davis',
    action: 'created',
    target: 'New analytics dashboard',
    time: '1 hour ago',
    avatar: 'ED',
    type: 'create',
  },
  {
    id: 4,
    user: 'Alex Kim',
    action: 'updated',
    target: 'API documentation',
    time: '2 hours ago',
    avatar: 'AK',
    type: 'update',
  },
  {
    id: 5,
    user: 'Jordan Lee',
    action: 'closed issue',
    target: '#892 - Memory leak',
    time: '3 hours ago',
    avatar: 'JL',
    type: 'issue',
  },
]

// Projects
export const projects = [
  {
    id: 1,
    name: 'E-commerce Platform',
    status: 'active',
    progress: 78,
    team: ['SC', 'MJ', 'ED'],
    priority: 'high',
    dueDate: 'Dec 15, 2024',
  },
  {
    id: 2,
    name: 'Mobile App Redesign',
    status: 'active',
    progress: 45,
    team: ['AK', 'JL'],
    priority: 'medium',
    dueDate: 'Jan 20, 2025',
  },
  {
    id: 3,
    name: 'API Gateway Migration',
    status: 'at-risk',
    progress: 32,
    team: ['SC', 'AK', 'MJ'],
    priority: 'high',
    dueDate: 'Dec 30, 2024',
  },
  {
    id: 4,
    name: 'Analytics Dashboard',
    status: 'completed',
    progress: 100,
    team: ['ED', 'JL'],
    priority: 'medium',
    dueDate: 'Nov 30, 2024',
  },
]

// Alerts/Tasks
export const alerts = [
  {
    id: 1,
    type: 'warning',
    title: 'High CPU Usage',
    message: 'Server load exceeding 85% for the past hour',
    time: '10 minutes ago',
  },
  {
    id: 2,
    type: 'error',
    title: 'Payment Gateway Error',
    message: '3 failed transactions in the last 30 minutes',
    time: '25 minutes ago',
  },
  {
    id: 3,
    type: 'info',
    title: 'Scheduled Maintenance',
    message: 'Database maintenance scheduled for tonight at 2 AM',
    time: '1 hour ago',
  },
  {
    id: 4,
    type: 'success',
    title: 'SSL Certificate Renewed',
    message: 'Certificate for api.example.com renewed successfully',
    time: '2 hours ago',
  },
]

// Table data
export const recentTransactions = [
  {
    id: 'TXN-001',
    customer: 'Acme Corp',
    email: 'billing@acme.com',
    amount: '$2,450.00',
    status: 'completed',
    date: 'Mar 28, 2024',
  },
  {
    id: 'TXN-002',
    customer: 'TechStart Inc',
    email: 'finance@techstart.io',
    amount: '$1,890.00',
    status: 'completed',
    date: 'Mar 28, 2024',
  },
  {
    id: 'TXN-003',
    customer: 'Global Solutions',
    email: 'accounts@globalsol.com',
    amount: '$3,200.00',
    status: 'pending',
    date: 'Mar 27, 2024',
  },
  {
    id: 'TXN-004',
    customer: 'Innovate Labs',
    email: 'billing@innovatelabs.co',
    amount: '$950.00',
    status: 'completed',
    date: 'Mar 27, 2024',
  },
  {
    id: 'TXN-005',
    customer: 'Digital Ventures',
    email: 'payments@digitalventures.com',
    amount: '$4,100.00',
    status: 'failed',
    date: 'Mar 26, 2024',
  },
  {
    id: 'TXN-006',
    customer: 'CloudNine Systems',
    email: 'finance@cloudnine.io',
    amount: '$2,750.00',
    status: 'completed',
    date: 'Mar 26, 2024',
  },
]
