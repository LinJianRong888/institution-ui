export type AgentStatus = 'active' | 'inactive'

export type Agent = {
  id: number
  name: string
  mobile: string
  region: string
  licenseNumber: string
  status: AgentStatus
  joinedAt: string
  lastActiveAt: string
  salesAmount: number
  orderCount: number
  customerCount: number
  conversionRate: number
  monthlyTarget: number
  pendingIssues: number
  remark: string
}

export type AgentFilters = {
  search: string
  status: 'all' | AgentStatus
  region: 'all' | string
  sortBy: 'sales' | 'orders' | 'customers' | 'lastActive'
}

export type AgentFormValues = Pick<
  Agent,
  'name' | 'mobile' | 'region' | 'licenseNumber' | 'status' | 'monthlyTarget' | 'remark'
>
