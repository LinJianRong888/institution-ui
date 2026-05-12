import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import type { AgentFilters, AgentFormValues } from '@/entities/agent/types'
import { fetchAgentDetail, fetchAgentList, toggleAgentStatus, updateAgent } from '@/mocks/repositories/institution-repository'

export function useAgentListQuery(filters: AgentFilters) {
  return useQuery({
    queryKey: ['agents', filters.search, filters.status, filters.region, filters.sortBy],
    queryFn: () => fetchAgentList(filters),
  })
}

export function useAgentDetailQuery(agentId: number | null) {
  return useQuery({
    queryKey: ['agent-detail', agentId],
    queryFn: () => fetchAgentDetail(agentId as number),
    enabled: agentId !== null,
  })
}

export function useUpdateAgentMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ agentId, values }: { agentId: number; values: AgentFormValues }) =>
      updateAgent(agentId, values),
    onSuccess: (agent) => {
      void queryClient.invalidateQueries({ queryKey: ['agents'] })
      void queryClient.invalidateQueries({ queryKey: ['institution-summary'] })
      void queryClient.invalidateQueries({ queryKey: ['analytics'] })
      queryClient.setQueryData(['agent-detail', agent.id], agent)
    },
  })
}

export function useToggleAgentStatusMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (agentId: number) => toggleAgentStatus(agentId),
    onSuccess: (agent) => {
      void queryClient.invalidateQueries({ queryKey: ['agents'] })
      void queryClient.invalidateQueries({ queryKey: ['institution-summary'] })
      void queryClient.invalidateQueries({ queryKey: ['analytics'] })
      queryClient.setQueryData(['agent-detail', agent.id], agent)
    },
  })
}
