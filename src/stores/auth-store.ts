import { create } from 'zustand'
import { createJSONStorage, persist } from 'zustand/middleware'
import type { InstitutionUser } from '@/entities/institution/types'

type AuthState = {
  isAuthenticated: boolean
  user: InstitutionUser | null
  login: (user: InstitutionUser) => void
  logout: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      isAuthenticated: false,
      user: null,
      login: (user) => set({ isAuthenticated: true, user }),
      logout: () => set({ isAuthenticated: false, user: null }),
    }),
    {
      name: 'institution-ui-auth',
      storage: createJSONStorage(() => localStorage),
    },
  ),
)
