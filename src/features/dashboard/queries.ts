import { useQuery } from '@tanstack/react-query'
import { fetchAnalytics, fetchInstitutionSummary } from '@/mocks/repositories/institution-repository'

export function useInstitutionSummaryQuery() {
  return useQuery({
    queryKey: ['institution-summary'],
    queryFn: fetchInstitutionSummary,
  })
}

export function useAnalyticsQuery() {
  return useQuery({
    queryKey: ['analytics'],
    queryFn: fetchAnalytics,
  })
}
