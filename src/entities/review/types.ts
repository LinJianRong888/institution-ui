export type ReviewIssue = {
  id: number
  agentId: number
  agentName: string
  issueType: string
  description: string
  severity: 'low' | 'medium' | 'high'
  status: 'pending' | 'investigating' | 'resolved'
  createdAt: string
}

export type ApiSpecSection = {
  id: string
  title: string
  intent: string
  endpoint: string
  method: 'GET' | 'POST' | 'PATCH'
  queryFields: string[]
  responseFields: string[]
}
