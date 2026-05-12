import { AlertTriangle, ArrowUpRight, BriefcaseBusiness, CircleDollarSign, ReceiptText, ShieldAlert } from 'lucide-react'
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { useAnalyticsQuery, useInstitutionSummaryQuery } from '@/features/dashboard/queries'
import { formatCurrency, formatNumber, formatPercent, formatShortDate } from '@/shared/lib/utils'
import { Badge } from '@/shared/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/ui/card'
import { Skeleton } from '@/shared/ui/skeleton'

function asNumber(value: unknown) {
  return typeof value === 'number' ? value : Number(value ?? 0)
}

const statsMeta = [
  {
    key: 'agentTotal',
    label: '下属 Agent 总数',
    icon: BriefcaseBusiness,
    accent: 'from-cyan-300/40 to-transparent',
    iconBg: 'bg-cyan-300/10 text-cyan-200',
  },
  {
    key: 'grossSales',
    label: '累计成交金额',
    icon: CircleDollarSign,
    accent: 'from-emerald-300/40 to-transparent',
    iconBg: 'bg-emerald-300/10 text-emerald-200',
  },
  {
    key: 'paidOrderCount',
    label: '已支付订单量',
    icon: ReceiptText,
    accent: 'from-indigo-300/40 to-transparent',
    iconBg: 'bg-indigo-300/10 text-indigo-200',
  },
  {
    key: 'pendingReviewCount',
    label: '待核对事项',
    icon: ShieldAlert,
    accent: 'from-amber-300/40 to-transparent',
    iconBg: 'bg-amber-300/10 text-amber-200',
  },
] as const

export function DashboardPage() {
  const summaryQuery = useInstitutionSummaryQuery()
  const analyticsQuery = useAnalyticsQuery()

  if (!summaryQuery.data || !analyticsQuery.data) {
    return (
      <div className="space-y-6 animate-fade-in">
        <section className="grid gap-4 xl:grid-cols-4">
          {[1, 2, 3, 4].map((i) => (
            <Card key={i} className="overflow-hidden rounded-[28px]">
              <Skeleton className="h-1.5 w-full rounded-none" />
              <CardHeader>
                <div className="flex items-center justify-between">
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-8 w-8 rounded-2xl" />
                </div>
                <Skeleton className="mt-2 h-9 w-32" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-4 w-44" />
              </CardContent>
            </Card>
          ))}
        </section>
        <section className="grid gap-6 2xl:grid-cols-[1.6fr_1fr]">
          <Card className="rounded-[28px]">
            <CardHeader>
              <Skeleton className="h-6 w-48" />
              <Skeleton className="mt-1 h-4 w-64" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-[360px] w-full" />
            </CardContent>
          </Card>
          <Card className="rounded-[28px]">
            <CardHeader>
              <Skeleton className="h-6 w-32" />
              <Skeleton className="mt-1 h-4 w-56" />
            </CardHeader>
            <CardContent className="space-y-4">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-28 w-full" />
              ))}
            </CardContent>
          </Card>
        </section>
      </div>
    )
  }

  const { trend, issues, ranking } = analyticsQuery.data
  const summary = summaryQuery.data

  return (
    <div className="space-y-6">
      <section className="grid gap-4 xl:grid-cols-4">
        {statsMeta.map((item, index) => {
          const Icon = item.icon
          const value = summary[item.key]
          const displayValue =
            item.key === 'grossSales'
              ? formatCurrency(value)
              : item.key === 'pendingReviewCount' || item.key === 'agentTotal' || item.key === 'paidOrderCount'
                ? formatNumber(value)
                : String(value)

          return (
            <Card key={item.key} className="card-hover group overflow-hidden rounded-[28px]" style={{ animationDelay: `${index * 80}ms` }}>
              <div className={`h-1.5 bg-gradient-to-r ${item.accent} transition-opacity group-hover:opacity-80`} />
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardDescription>{item.label}</CardDescription>
                  <div className={`rounded-2xl border border-slate-700/70 p-2 transition-colors group-hover:border-slate-600/80 ${item.iconBg}`}>
                    <Icon className="h-4 w-4" />
                  </div>
                </div>
                <CardTitle className="text-3xl">{displayValue}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-slate-400">
                  {item.key === 'agentTotal'
                    ? `活跃 ${summary.activeAgentTotal} / 非活跃 ${summary.inactiveAgentTotal}`
                    : item.key === 'pendingReviewCount'
                      ? '建议在例会前逐项确认。'
                      : item.key === 'grossSales'
                        ? `月目标完成率 ${formatPercent(summary.monthlyTargetCompletion * 100)}`
                        : `人均成交 ${formatCurrency(summary.avgAgentSales)}`}
                </p>
              </CardContent>
            </Card>
          )
        })}
      </section>

      <section className="grid gap-6 2xl:grid-cols-[1.6fr_1fr]">
        <Card className="rounded-[28px] overflow-hidden">
          <CardHeader className="flex-row items-end justify-between">
            <div>
              <CardTitle className="text-xl">成交趋势与订单走势</CardTitle>
              <CardDescription>用来讨论机构层看板是否需要按周或按月聚合。</CardDescription>
            </div>
            <Badge tone="info">Demo Trend</Badge>
          </CardHeader>
          <CardContent className="h-[360px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trend} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="sales-fill" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#2dd4bf" stopOpacity={0.45} />
                    <stop offset="100%" stopColor="#2dd4bf" stopOpacity={0.02} />
                  </linearGradient>
                  <linearGradient id="orders-fill" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#60a5fa" stopOpacity={0.35} />
                    <stop offset="100%" stopColor="#60a5fa" stopOpacity={0.02} />
                  </linearGradient>
                </defs>
                <CartesianGrid stroke="rgba(148, 163, 184, 0.12)" vertical={false} />
                <XAxis dataKey="period" tickFormatter={formatShortDate} stroke="rgba(148, 163, 184, 0.6)" tickLine={false} axisLine={false} />
                <YAxis stroke="rgba(148, 163, 184, 0.6)" tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(15, 23, 42, 0.96)',
                    border: '1px solid rgba(148, 163, 184, 0.18)',
                    borderRadius: '16px',
                    color: '#e2e8f0',
                    boxShadow: '0 12px 32px rgba(2,8,23,0.5)',
                  }}
                  formatter={(value, name) => [
                    name === 'salesAmount' ? formatCurrency(asNumber(value)) : formatNumber(asNumber(value)),
                    name === 'salesAmount' ? '成交金额' : '订单数',
                  ]}
                  labelFormatter={(value) => formatShortDate(String(value))}
                />
                <Area type="monotone" dataKey="salesAmount" stroke="#5eead4" fill="url(#sales-fill)" strokeWidth={2.5} />
                <Area type="monotone" dataKey="orderCount" stroke="#60a5fa" fill="url(#orders-fill)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="rounded-[28px]">
          <CardHeader>
            <CardTitle className="text-xl">待核对事项</CardTitle>
            <CardDescription>帮助业务确认机构用户是否需要异常工单视图。</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {issues.map((issue) => (
              <div key={issue.id} className="rounded-2xl border border-slate-700/70 bg-slate-950/50 p-4 transition-colors hover:border-slate-600/80">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-medium text-white">{issue.issueType}</p>
                    <p className="mt-1 text-sm text-slate-400">{issue.agentName}</p>
                  </div>
                  <Badge tone={issue.severity === 'high' ? 'danger' : issue.severity === 'medium' ? 'warning' : 'default'}>
                    {issue.severity}
                  </Badge>
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-300">{issue.description}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <Card className="rounded-[28px]">
          <CardHeader>
            <CardTitle className="text-xl">高价值 Agent 排名</CardTitle>
            <CardDescription>用于讨论机构侧是否需要重点成员榜单与目标完成监控。</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {ranking.map((agent, index) => (
              <div key={agent.id} className="flex items-center justify-between rounded-2xl border border-slate-700/70 bg-slate-950/50 px-4 py-4 transition-colors hover:border-slate-600/80">
                <div className="flex items-center gap-4">
                  <div className={`flex h-10 w-10 items-center justify-center rounded-2xl text-sm font-semibold ${
                    index === 0 ? 'bg-amber-400/15 text-amber-200' :
                    index === 1 ? 'bg-slate-400/15 text-slate-300' :
                    index === 2 ? 'bg-amber-700/15 text-amber-600/80' :
                    'bg-slate-800 text-slate-300'
                  }`}>
                    {index + 1}
                  </div>
                  <div>
                    <p className="font-medium text-white">{agent.name}</p>
                    <p className="text-sm text-slate-400">{agent.region} · {agent.orderCount} 单</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-semibold text-cyan-100">{formatCurrency(agent.salesAmount)}</p>
                  <p className="text-xs text-slate-500">转化率 {formatPercent(agent.conversionRate)}</p>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="card-hover rounded-[28px] bg-gradient-to-br from-cyan-300/10 via-slate-950/40 to-slate-950/30">
          <CardHeader>
            <CardTitle className="text-xl">本轮会议建议聚焦</CardTitle>
            <CardDescription>这个区块故意做成"产品讨论提示"，帮助你现场推进需求。</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm leading-7 text-slate-300">
            <div className="rounded-2xl border border-slate-700/70 bg-slate-950/50 p-4 transition-colors hover:border-slate-600/80">
              <div className="flex items-center gap-2 font-medium text-white">
                <ArrowUpRight className="h-4 w-4 text-cyan-200" />
                是否需要机构看全量下属，还是仅看自己创建的下属
              </div>
            </div>
            <div className="rounded-2xl border border-slate-700/70 bg-slate-950/50 p-4 transition-colors hover:border-slate-600/80">
              <div className="flex items-center gap-2 font-medium text-white">
                <AlertTriangle className="h-4 w-4 text-amber-200" />
                成交金额是否只统计已支付订单，是否允许按时间归属到支付日
              </div>
            </div>
            <div className="rounded-2xl border border-slate-700/70 bg-slate-950/50 p-4 transition-colors hover:border-slate-600/80">
              <div className="flex items-center gap-2 font-medium text-white">
                <ShieldAlert className="h-4 w-4 text-rose-200" />
                Agent 状态切换是否要触发审批、原因记录、历史留痕
              </div>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  )
}
