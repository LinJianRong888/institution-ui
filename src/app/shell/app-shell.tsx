import { BarChart3, BriefcaseBusiness, FileCode2, LayoutDashboard, LogOut } from 'lucide-react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { Button } from '@/shared/ui/button'
import { cn } from '@/shared/lib/utils'
import { useAuthStore } from '@/stores/auth-store'

const navItems = [
  { to: '/dashboard', label: '总览', icon: LayoutDashboard },
  { to: '/agents', label: 'Agent 管理', icon: BriefcaseBusiness },
  { to: '/analytics', label: '核对分析', icon: BarChart3 },
  { to: '/api-spec', label: 'API 反推', icon: FileCode2 },
]

export function AppShell() {
  const location = useLocation()
  const user = useAuthStore((state) => state.user)
  const logout = useAuthStore((state) => state.logout)

  return (
    <div className="min-h-screen bg-transparent text-slate-100">
      <div className="mx-auto flex min-h-screen max-w-[1600px] flex-col gap-4 p-4 lg:flex-row lg:p-6">
        <aside className="panel grid-pattern rounded-[28px] border border-slate-800/80 p-4 lg:sticky lg:top-6 lg:h-[calc(100vh-48px)] lg:w-[280px] lg:p-5">
          <div className="mb-8 flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-cyan-300/15 text-cyan-200">
              <BriefcaseBusiness className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-cyan-200/70">Institution OS</p>
              <h1 className="mt-1 text-lg font-semibold text-white">机构型角色原型</h1>
            </div>
          </div>

          <div className="mb-6 rounded-2xl border border-slate-700/70 bg-slate-950/50 p-4">
            <p className="text-xs uppercase tracking-[0.24em] text-slate-500">Demo Session</p>
            <p className="mt-2 text-base font-semibold text-slate-50">{user?.organizationName}</p>
            <p className="mt-1 text-sm text-slate-400">{user?.roleLabel}</p>
            <p className="mt-3 text-xs text-cyan-200">固定账号登录，仅用于会议演示与 API 反推。</p>
          </div>

          <nav className="flex flex-col gap-2">
            {navItems.map((item) => {
              const Icon = item.icon

              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    cn(
                      'flex items-center gap-3 rounded-2xl border px-4 py-3 text-sm transition',
                      isActive
                        ? 'border-cyan-300/30 bg-cyan-300/10 text-cyan-100'
                        : 'border-transparent bg-transparent text-slate-300 hover:border-slate-700/70 hover:bg-slate-900/50',
                    )
                  }
                >
                  <Icon className="h-4 w-4" />
                  <span>{item.label}</span>
                </NavLink>
              )
            })}
          </nav>

          <div className="mt-auto hidden lg:block">
            <Button className="mt-8 w-full justify-center" variant="secondary" onClick={logout}>
              <LogOut className="h-4 w-4" />
              退出演示
            </Button>
          </div>
        </aside>

        <main className="min-w-0 flex-1">
          <header className="mb-4 flex flex-col gap-3 rounded-[28px] border border-slate-800/80 bg-slate-950/45 p-5 backdrop-blur lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm text-slate-400">当前页面</p>
              <p className="text-xl font-semibold text-white">{navItems.find((item) => item.to === location.pathname)?.label ?? '机构后台'}</p>
            </div>
            <div className="flex items-center gap-3">
              <div className="rounded-2xl border border-emerald-400/20 bg-emerald-400/10 px-4 py-2 text-sm text-emerald-200">
                MOCK API 模式
              </div>
              <Button className="lg:hidden" variant="secondary" onClick={logout}>
                <LogOut className="h-4 w-4" />
                退出
              </Button>
            </div>
          </header>
          <Outlet />
        </main>
      </div>
    </div>
  )
}
