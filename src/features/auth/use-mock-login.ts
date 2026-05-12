import { useMutation } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { loginWithMockCredentials } from '@/mocks/repositories/institution-repository'
import { useAuthStore } from '@/stores/auth-store'

export function useMockLogin() {
  const navigate = useNavigate()
  const login = useAuthStore((state) => state.login)

  return useMutation({
    mutationFn: ({ username, password }: { username: string; password: string }) =>
      loginWithMockCredentials(username, password),
    onSuccess: (user) => {
      login(user)
      navigate('/dashboard', { replace: true })
    },
  })
}
