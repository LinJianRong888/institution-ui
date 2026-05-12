import type { Agent, AgentFilters, AgentFormValues } from '@/entities/agent/types'
import { apiSpecSections, buildSummary, demoUser, initialAgents, regionPerformance, reviewIssues, trendData } from '@/mocks/db/demo-data'

let agents = [...initialAgents]

function delay<T>(payload: T, timeout = 250): Promise<T> {
  return new Promise((resolve) => {
    window.setTimeout(() => resolve(payload), timeout)
  })
}

function sortAgents(items: Agent[], sortBy: AgentFilters['sortBy']) {
  const cloned = [...items]

  switch (sortBy) {
    case 'orders':
      return cloned.sort((a, b) => b.orderCount - a.orderCount)
    case 'customers':
      return cloned.sort((a, b) => b.customerCount - a.customerCount)
    case 'lastActive':
      return cloned.sort(
        (a, b) => new Date(b.lastActiveAt).getTime() - new Date(a.lastActiveAt).getTime(),
      )
    case 'sales':
    default:
      return cloned.sort((a, b) => b.salesAmount - a.salesAmount)
  }
}

export async function loginWithMockCredentials(username: string, password: string) {
  if (username !== 'institution' || password !== 'demo123') {
    throw new Error('演示环境仅开放固定账号 institution / demo123')
  }

  return delay(demoUser, 450)
}

export async function fetchInstitutionSummary() {
  return delay(buildSummary(agents))
}

export async function fetchAgentList(filters: AgentFilters) {
  const search = filters.search.trim().toLowerCase()

  const filtered = agents.filter((agent) => {
    const matchesSearch =
      search.length === 0 ||
      agent.name.toLowerCase().includes(search) ||
      agent.mobile.includes(search) ||
      agent.licenseNumber.toLowerCase().includes(search)
    const matchesStatus = filters.status === 'all' || agent.status === filters.status
    const matchesRegion = filters.region === 'all' || agent.region === filters.region
    return matchesSearch && matchesStatus && matchesRegion
  })

  return delay({
    items: sortAgents(filtered, filters.sortBy),
    availableRegions: [...new Set(agents.map((agent) => agent.region))],
  })
}

export async function fetchAgentDetail(agentId: number) {
  const agent = agents.find((item) => item.id === agentId)

  if (!agent) {
    throw new Error('未找到对应业务员')
  }

  return delay(agent)
}

export async function updateAgent(agentId: number, values: AgentFormValues) {
  agents = agents.map((agent) =>
    agent.id === agentId
      ? {
          ...agent,
          ...values,
          lastActiveAt: new Date().toISOString(),
        }
      : agent,
  )

  const updated = agents.find((agent) => agent.id === agentId)

  if (!updated) {
    throw new Error('业务员更新失败')
  }

  return delay(updated, 400)
}

export async function toggleAgentStatus(agentId: number) {
  const target = agents.find((agent) => agent.id === agentId)

  if (!target) {
    throw new Error('未找到对应业务员')
  }

  return updateAgent(agentId, {
    name: target.name,
    mobile: target.mobile,
    region: target.region,
    licenseNumber: target.licenseNumber,
    monthlyTarget: target.monthlyTarget,
    remark: target.remark,
    status: target.status === 'active' ? 'inactive' : 'active',
  })
}

export async function fetchAnalytics() {
  return delay({
    trend: trendData,
    regionDistribution: regionPerformance,
    issues: reviewIssues,
    ranking: [...agents].sort((a, b) => b.salesAmount - a.salesAmount).slice(0, 5),
  })
}

export async function fetchApiSpecs() {
  return delay(apiSpecSections)
}
