export type InstitutionUser = {
  id: number
  username: string
  organizationName: string
  roleLabel: string
}

export type InstitutionSummary = {
  agentTotal: number
  activeAgentTotal: number
  inactiveAgentTotal: number
  grossSales: number
  paidOrderCount: number
  avgAgentSales: number
  pendingReviewCount: number
  monthlyTargetCompletion: number
}

export type TrendPoint = {
  period: string
  salesAmount: number
  orderCount: number
}

export type RegionPerformance = {
  region: string
  salesAmount: number
  agentCount: number
}
