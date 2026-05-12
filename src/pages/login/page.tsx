import { useState } from 'react'
import { ArrowRight, LockKeyhole, Sparkles } from 'lucide-react'
import { Navigate } from 'react-router-dom'
import { useMockLogin } from '@/features/auth/use-mock-login'
import { Button } from '@/shared/ui/button'
import { Field, Input } from '@/shared/ui/fields'
import { useAuthStore } from '@/stores/auth-store'

const featureCards = [
  ['总览看板', '机构层 KPI、目标完成率、异常提醒。'],
  ['Agent 管理', '筛选、编辑、状态切换、绩效核对。'],
  ['API 反推', '把 UI 直接转成未来接口草案。'],
]

export function LoginPage() {
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated)
  const loginMutation = useMockLogin()
  const [username, setUsername] = useState('institution')
  const [password, setPassword] = useState('demo123')

  if (isAuthenticated) {
    return <Navigate to="/dashboard" replace />
  }

  return (
    <div className="grid min-h-screen bg-transparent px-4 py-6 lg:grid-cols-[1.15fr_0.85fr] lg:px-8">
      <section className="hidden rounded-[32px] border border-slate-800/70 bg-slate-950/50 p-10 backdrop-blur lg:flex lg:flex-col animate-fade-in">
        <div className="max-w-xl">
          <p className="inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-4 py-2 text-sm text-cyan-100">
            <Sparkles className="h-4 w-4" />
            机构运营演示环境
          </p>
          <h1 className="mt-8 text-5xl font-semibold leading-tight text-white">
            用一套高保真 UI，反推出机构后台真正需要的业务接口。
          </h1>
          <p className="mt-6 max-w-lg text-lg leading-8 text-slate-300">
            当前系统专注会议演示与需求梳理，不接后端、不做真实鉴权，通过完整交互帮助业务和研发确认页面形态、字段定义、筛选规则与 API 责任边界。
          </p>
        </div>

        <div className="mt-auto grid gap-4 xl:grid-cols-3">
          {featureCards.map(([title, desc], i) => (
            <div key={title} className="group rounded-3xl border border-slate-700/70 bg-slate-900/60 p-5 transition-all duration-300 hover:border-cyan-300/15 hover:bg-slate-900/80" style={{ animationDelay: `${300 + i * 120}ms` }}>
              <p className="text-base font-semibold text-white group-hover:text-cyan-100 transition-colors">{title}</p>
              <p className="mt-3 text-sm leading-6 text-slate-400">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="flex items-center justify-center lg:p-10 animate-scale-in">
        <div className="panel w-full max-w-md rounded-[32px] border border-slate-800/80 p-6 shadow-2xl lg:p-8">
          <div className="mb-8">
            <p className="text-sm uppercase tracking-[0.25em] text-slate-500">Mock Sign In</p>
            <h2 className="mt-3 text-3xl font-semibold text-white">进入机构工作台</h2>
            <p className="mt-3 text-sm leading-6 text-slate-400">
              使用固定演示账号登录。后续如需接入真实鉴权，只替换当前 mock 仓库即可。
            </p>
          </div>

          <form
            className="space-y-5"
            onSubmit={(event) => {
              event.preventDefault()
              loginMutation.mutate({ username, password })
            }}
          >
            <Field label="用户名">
              <Input value={username} onChange={(event) => setUsername(event.target.value)} />
            </Field>

            <Field label="密码">
              <Input
                type="password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
              />
            </Field>

            {loginMutation.error ? (
              <div className="rounded-2xl border border-rose-400/20 bg-rose-400/10 px-4 py-3 text-sm text-rose-200 animate-scale-in">
                {loginMutation.error.message}
              </div>
            ) : null}

            <div className="rounded-2xl border border-slate-700/70 bg-gradient-to-br from-slate-950/80 to-cyan-950/30 p-4 text-sm text-slate-300">
              <div className="flex items-center gap-2 text-cyan-100">
                <LockKeyhole className="h-4 w-4" />
                固定登录信息
              </div>
              <div className="mt-2 space-y-1">
                <p className="flex items-center gap-2">
                  <span className="text-slate-500">用户名</span>
                  <code className="rounded-lg border border-slate-700/70 bg-slate-900/70 px-2 py-0.5 text-xs text-cyan-100">institution</code>
                </p>
                <p className="flex items-center gap-2">
                  <span className="text-slate-500">密码</span>
                  <code className="rounded-lg border border-slate-700/70 bg-slate-900/70 px-2 py-0.5 text-xs text-cyan-100">demo123</code>
                </p>
              </div>
            </div>

            <Button className="w-full justify-center py-3 text-sm" type="submit" disabled={loginMutation.isPending}>
              {loginMutation.isPending ? '进入中...' : '进入演示系统'}
              <ArrowRight className="h-4 w-4" />
            </Button>
          </form>
        </div>
      </section>
    </div>
  )
}
