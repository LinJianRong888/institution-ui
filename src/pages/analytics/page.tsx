import { Bar, BarChart, CartesianGrid, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { useAnalyticsQuery, useInstitutionSummaryQuery } from '@/features/dashboard/queries'
import { formatCurrency, formatNumber, formatShortDate } from '@/shared/lib/utils'
import { Badge } from '@/shared/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/ui/card'
import { Skeleton } from '@/shared/ui/skeleton'

const pieColors = ['#5eead4', '#60a5fa', '#c084fc', '#fbbf24']

function asNumber(value: unknown) {
  return typeof value === 'number' ? value : Number(value ?? 0)
}

const statusBadgeTone: Record<string, 'success' | 'warning' | 'danger' | 'default'> = {
  resolved: 'success',
  investigating: 'warning',
  pending: 'default',
}

export function AnalyticsPage() {
  const analyticsQuery = useAnalyticsQuery()
  const summaryQuery = useInstitutionSummaryQuery()

  if (!analyticsQuery.data || !summaryQuery.data) {
    return (
      <div className="space-y-6 animate-fade-in">
        <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
          <Card className="rounded-[28px]">
            <CardHeader>
              <Skeleton className="h-7 w-40" />
              <Skeleton className="mt-1 h-4 w-72" />
            </CardHeader>
            <CardContent className="grid gap-4 lg:grid-cols-[0.95fr_1.05fr]">
              <Skeleton className="h-[320px] w-full" />
              <div className="space-y-3">
                {[1, 2, 3, 4].map((i) => (
                  <Skeleton key={i} className="h-24 w-full" />
                ))}
              </div>
            </CardContent>
          </Card>
          <Card className="rounded-[28px]">
            <CardHeader>
              <Skeleton className="h-7 w-32" />
              <Skeleton className="mt-1 h-4 w-64" />
            </CardHeader>
            <CardContent className="space-y-4">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-32 w-full" />
              ))}
            </CardContent>
          </Card>
        </section>
      </div>
    )
  }

  const { trend, regionDistribution, issues, ranking } = analyticsQuery.data

  return (
    <div className="space-y-6">
      <section className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <Card className="rounded-[28px]">
          <CardHeader>
            <CardTitle className="text-xl">区域成交分布</CardTitle>
            <CardDescription>这块主要帮助讨论机构用户是否更需要区域视角还是 agent 视角。</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="h-[320px]">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={regionDistribution} dataKey="salesAmount" nameKey="region" innerRadius={70} outerRadius={110} paddingAngle={2}>
                    {regionDistribution.map((entry, index) => (
                      <Cell key={entry.region} fill={pieColors[index % pieColors.length]} stroke="transparent" />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(15, 23, 42, 0.96)',
                      border: '1px solid rgba(148, 163, 184, 0.18)',
                      borderRadius: '16px',
                      boxShadow: '0 12px 32px rgba(2,8,23,0.5)',
                    }}
                    formatter={(value) => [formatCurrency(asNumber(value)), '成交金额']}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="space-y-3">
              {regionDistribution.map((item, index) => (
                <div key={item.region} className="rounded-2xl border border-slate-700/70 bg-slate-950/50 p-4 transition-colors hover:border-slate-600/80">
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <span className="h-3 w-3 rounded-full ring-2 ring-offset-2 ring-offset-slate-950/50" style={{ backgroundColor: pieColors[index % pieColors.length], boxShadow: `0 0 8px ${pieColors[index % pieColors.length]}40` }} />
                      <span className="font-medium text-white">{item.region}</span>
                    </div>
                    <Badge>{item.agentCount} 人</Badge>
                  </div>
                  <p className="mt-3 text-lg font-semibold text-cyan-100">{formatCurrency(item.salesAmount)}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-[28px]">
          <CardHeader>
            <CardTitle className="text-xl">异常核对列表</CardTitle>
            <CardDescription>用于定义是否需要状态流转、责任人、处理结论等字段。</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {issues.map((issue) => (
              <div key={issue.id} className="rounded-2xl border border-slate-700/70 bg-slate-950/50 p-4 transition-colors hover:border-slate-600/80">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="font-medium text-white">{issue.agentName}</p>
                    <p className="mt-1 text-sm text-slate-400">{issue.issueType}</p>
                  </div>
                  <Badge tone={statusBadgeTone[issue.status] ?? 'default'}>
                    {issue.status}
                  </Badge>
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-300">{issue.description}</p>
                <p className="mt-3 text-xs text-slate-500">创建于 {new Date(issue.createdAt).toLocaleString('zh-CN')}</p>
              </div>
            ))}
          </CardContent>
        </Card>
      </section>

      <section className="grid gap-6 2xl:grid-cols-[1.1fr_0.9fr]">
        <Card className="rounded-[28px] overflow-hidden">
          <CardHeader>
            <CardTitle className="text-xl">周度订单量走势</CardTitle>
            <CardDescription>如果业务更关注对账与核对，这里也可以切成"支付成功订单数"。</CardDescription>
          </CardHeader>
          <CardContent className="h-[340px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={trend} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
                <CartesianGrid stroke="rgba(148, 163, 184, 0.12)" vertical={false} />
                <XAxis dataKey="period" tickFormatter={formatShortDate} stroke="rgba(148, 163, 184, 0.6)" tickLine={false} axisLine={false} />
                <YAxis stroke="rgba(148, 163, 184, 0.6)" tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: 'rgba(15, 23, 42, 0.96)',
                    border: '1px solid rgba(148, 163, 184, 0.18)',
                    borderRadius: '16px',
                    boxShadow: '0 12px 32px rgba(2,8,23,0.5)',
                  }}
                  formatter={(value) => [formatNumber(asNumber(value)), '订单数']}
                />
                <Bar dataKey="orderCount" radius={[12, 12, 4, 4]} fill="#60a5fa" maxBarSize={48} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card className="rounded-[28px]">
          <CardHeader>
            <CardTitle className="text-xl">分析结论区</CardTitle>
            <CardDescription>把业务会议里最容易争议的问题显式摆出来。</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-sm leading-7 text-slate-300">
            <div className="rounded-2xl border border-slate-700/70 bg-slate-950/50 p-4 transition-colors hover:border-slate-600/80">
              当前 mock 数据下，机构整体成交金额为 <span className="font-semibold text-cyan-100">{formatCurrency(summaryQuery.data.grossSales)}</span>，但异常事项占比仍偏高，说明未来接口需要同时返回指标和异常列表，而不是只给一组总数。
            </div>
            <div className="rounded-2xl border border-slate-700/70 bg-slate-950/50 p-4 transition-colors hover:border-slate-600/80">
              Top 1 agent 为 <span className="font-semibold text-white">{ranking[0]?.name}</span>，成交 <span className="font-semibold text-cyan-100">{formatCurrency(ranking[0]?.salesAmount ?? 0)}</span>。如果业务需要排名榜，接口应直接支持排序与分页。
            </div>
            <div className="rounded-2xl border border-slate-700/70 bg-slate-950/50 p-4 transition-colors hover:border-slate-600/80">
              趋势图说明"聚合口径"是核心需求：周、月、支付日、下单日、区域维度都需要在接口设计阶段先定清楚。
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  )
}
