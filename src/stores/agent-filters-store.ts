import { create } from 'zustand'
import type { AgentFilters } from '@/entities/agent/types'

type AgentFiltersState = AgentFilters & {
  setFilter: <K extends keyof AgentFilters>(key: K, value: AgentFilters[K]) => void
  reset: () => void
}

const defaultFilters: AgentFilters = {
  search: '',
  status: 'all',
  region: 'all',
  sortBy: 'sales',
}

export const useAgentFiltersStore = create<AgentFiltersState>((set) => ({
  ...defaultFilters,
  setFilter: (key, value) => set({ [key]: value }),
  reset: () => set(defaultFilters),
}))
