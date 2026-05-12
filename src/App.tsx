import { Navigate, Route, Routes } from 'react-router-dom'
import { ProtectedRoute } from '@/app/protected-route'
import { AppShell } from '@/app/shell/app-shell'
import { DashboardPage } from '@/pages/dashboard/page'
import { AgentsPage } from '@/pages/agents/page'
import { AnalyticsPage } from '@/pages/analytics/page'
import { ApiSpecPage } from '@/pages/api-spec/page'
import { LoginPage } from '@/pages/login/page'
import { useAuthStore } from '@/stores/auth-store'

function HomeRedirect() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated)

  return <Navigate to={isAuthenticated ? '/dashboard' : '/login'} replace />
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<HomeRedirect />} />
      <Route path="/login" element={<LoginPage />} />
      <Route
        element={
          <ProtectedRoute>
            <AppShell />
          </ProtectedRoute>
        }
      >
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/agents" element={<AgentsPage />} />
        <Route path="/analytics" element={<AnalyticsPage />} />
        <Route path="/api-spec" element={<ApiSpecPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
