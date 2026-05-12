import { useEffect, useState } from 'react'
import { LoaderCircle, PencilLine, Search, UserRoundCheck } from 'lucide-react'
import type { Agent, AgentFormValues } from '@/entities/agent/types'
import { useAgentDetailQuery, useAgentListQuery, useToggleAgentStatusMutation, useUpdateAgentMutation } from '@/features/agent-management/queries'
import { formatCurrency, formatNumber, formatPercent } from '@/shared/lib/utils'
import { Badge } from '@/shared/ui/badge'
import { Button } from '@/shared/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/ui/card'
import { Field, Input, Select, Textarea } from '@/shared/ui/fields'
import { Skeleton } from '@/shared/ui/skeleton'
import { useAgentFiltersStore } from '@/stores/agent-filters-store'

const emptyForm: AgentFormValues = {
  name: '',
  mobile: '',
  region: '',
  licenseNumber: '',
  status: 'active',
  monthlyTarget: 0,
  remark: '',
}

function buildForm(agent: Agent): AgentFormValues {
  return {
    name: agent.name,
    mobile: agent.mobile,
    region: agent.region,
    licenseNumber: agent.licenseNumber,
    status: agent.status,
    monthlyTarget: agent.monthlyTarget,
    remark: agent.remark,
  }
}

export function AgentsPage() {
  const search = useAgentFiltersStore((state) => state.search)
  const status = useAgentFiltersStore((state) => state.status)
  const region = useAgentFiltersStore((state) => state.region)
  const sortBy = useAgentFiltersStore((state) => state.sortBy)
  const setFilter = useAgentFiltersStore((state) => state.setFilter)
  const resetFilters = useAgentFiltersStore((state) => state.reset)

  const agentListQuery = useAgentListQuery({ search, status, region, sortBy })
  const [selectedAgentId, setSelectedAgentId] = useState<number | null>(null)
  const agentDetailQuery = useAgentDetailQuery(selectedAgentId)
  const updateAgentMutation = useUpdateAgentMutation()
  const toggleStatusMutation = useToggleAgentStatusMutation()
  const [formValues, setFormValues] = useState<AgentFormValues>(emptyForm)

  useEffect(() => {
    if (agentListQuery.data?.items.length && selectedAgentId === null) {
      setSelectedAgentId(agentListQuery.data.items[0].id)
    }
  }, [agentListQuery.data, selectedAgentId])

  useEffect(() => {
    if (agentDetailQuery.data) {
      setFormValues(buildForm(agentDetailQuery.data))
    }
  }, [agentDetailQuery.data])

  if (!agentListQuery.data) {
    return (
      <div className="grid gap-6 2xl:grid-cols-[1.35fr_0.85fr] animate-fade-in">
        <div className="space-y-6">
          <Card className="rounded-[28px]">
            <CardHeader>
              <Skeleton className="h-7 w-36" />
              <Skeleton className="mt-1 h-4 w-72" />
            </CardHeader>
            <CardContent className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="flex flex-col gap-2">
                  <Skeleton className="h-4 w-12" />
                  <Skeleton className="h-10 w-full" />
                </div>
              ))}
            </CardContent>
          </Card>
          <Card className="rounded-[28px]">
            <CardContent className="p-0">
              <Skeleton className="h-[400px] w-full" />
            </CardContent>
          </Card>
        </div>
        <Card className="rounded-[28px]">
          <CardHeader>
            <Skeleton className="h-7 w-40" />
            <Skeleton className="mt-1 h-4 w-64" />
          </CardHeader>
          <CardContent>
            <Skeleton className="h-60 w-full" />
          </CardContent>
        </Card>
      </div>
    )
  }

  const selectedAgent = agentDetailQuery.data

  return (
    <div className="grid gap-6 2xl:grid-cols-[1.35fr_0.85fr]">
      <div className="space-y-6">
        <Card className="rounded-[28px]">
          <CardHeader>
            <CardTitle className="text-xl">Agent 管理台</CardTitle>
            <CardDescription>当前页面故意保留高密度筛选和编辑能力，用于会议时直接核定字段范围。</CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
            <Field label="搜索">
              <div className="relative">
                <Search className="pointer-events-none absolute left-3 top-3 h-4 w-4 text-slate-500" />
                <Input
                  className="pl-9"
                  placeholder="姓名 / 手机 / 执照号"
                  value={search}
                  onChange={(event) => setFilter('search', event.target.value)}
                />
              </div>
            </Field>

            <Field label="状态">
              <Select value={status} onChange={(event) => setFilter('status', event.target.value as typeof status)}>
                <option value="all">全部</option>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </Select>
            </Field>

            <Field label="区域">
              <Select value={region} onChange={(event) => setFilter('region', event.target.value)}>
                <option value="all">全部区域</option>
                {agentListQuery.data.availableRegions.map((region) => (
                  <option key={region} value={region}>
                    {region}
                  </option>
                ))}
              </Select>
            </Field>

            <Field label="排序">
              <Select value={sortBy} onChange={(event) => setFilter('sortBy', event.target.value as typeof sortBy)}>
                <option value="sales">按成交金额</option>
                <option value="orders">按订单数</option>
                <option value="customers">按客户数</option>
                <option value="lastActive">按最近活跃</option>
              </Select>
            </Field>

            <div className="flex items-end">
              <Button className="w-full" variant="secondary" onClick={resetFilters}>
                重置筛选
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-[28px]">
          <CardContent className="overflow-x-auto p-0">
            <table className="min-w-full text-left text-sm">
              <thead className="bg-slate-950/55 text-slate-400">
                <tr>
                  {['Agent', '区域', '状态', '成交金额', '订单数', '客户数', '最近活跃'].map((head) => (
                    <th key={head} className="px-5 py-4 font-medium">
                      {head}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {agentListQuery.data.items.map((agent) => {
                  const isActive = selectedAgentId === agent.id
                  return (
                    <tr
                      key={agent.id}
                      className={`cursor-pointer border-t border-slate-800/70 transition-all duration-150 hover:bg-slate-900/50 ${
                        isActive ? 'bg-cyan-300/6 ring-1 ring-inset ring-cyan-300/10' : ''
                      }`}
                      onClick={() => setSelectedAgentId(agent.id)}
                    >
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2">
                          <span className={`h-2 w-2 rounded-full flex-shrink-0 ${agent.status === 'active' ? 'bg-emerald-400' : 'bg-slate-500'}`} />
                          <div>
                            <div className="font-medium text-white">{agent.name}</div>
                            <div className="mt-1 text-xs text-slate-500">{agent.mobile} · {agent.licenseNumber}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-4 text-slate-300">{agent.region}</td>
                      <td className="px-5 py-4">
                        <Badge tone={agent.status === 'active' ? 'success' : 'warning'}>
                          {agent.status}
                        </Badge>
                      </td>
                      <td className="px-5 py-4 font-medium text-cyan-100">{formatCurrency(agent.salesAmount)}</td>
                      <td className="px-5 py-4 text-slate-300">{formatNumber(agent.orderCount)}</td>
                      <td className="px-5 py-4 text-slate-300">{formatNumber(agent.customerCount)}</td>
                      <td className="px-5 py-4 text-slate-400">{new Date(agent.lastActiveAt).toLocaleString('zh-CN', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </CardContent>
        </Card>
      </div>

      <Card className="rounded-[28px] border-cyan-300/10 bg-slate-950/55 sticky top-6 self-start">
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-xl">
            <PencilLine className="h-5 w-5 text-cyan-200" />
            Agent 详情与编辑
          </CardTitle>
          <CardDescription>这里模拟了机构用户最核心的资料核对与状态调整动作。</CardDescription>
        </CardHeader>
        <CardContent>
          {!agentDetailQuery.data && selectedAgentId !== null ? (
            <div className="flex h-40 items-center justify-center gap-2 text-sm text-slate-500">
              <LoaderCircle className="h-4 w-4 animate-spin" />
              正在读取业务员详情...
            </div>
          ) : !selectedAgent ? (
            <div className="flex h-40 items-center justify-center text-sm text-slate-500">
              请从左侧列表选择一位 Agent 查看详情
            </div>
          ) : (
            <div className="space-y-5">
              <div className="rounded-2xl border border-slate-700/70 bg-gradient-to-br from-slate-900/60 to-slate-900/30 p-4">
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-cyan-300/10 text-lg font-semibold text-cyan-200">
                      {selectedAgent.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-lg font-semibold text-white">{selectedAgent.name}</p>
                      <p className="mt-0.5 text-sm text-slate-400">{selectedAgent.region}</p>
                    </div>
                  </div>
                  <Button
                    variant={selectedAgent.status === 'active' ? 'secondary' : 'primary'}
                    size="sm"
                    onClick={() => toggleStatusMutation.mutate(selectedAgent.id)}
                    disabled={toggleStatusMutation.isPending}
                  >
                    <UserRoundCheck className="h-4 w-4" />
                    切换为 {selectedAgent.status === 'active' ? 'inactive' : 'active'}
                  </Button>
                </div>
                <p className="mt-2 text-xs text-slate-500">最近活跃 {new Date(selectedAgent.lastActiveAt).toLocaleDateString('zh-CN')}</p>
                <div className="mt-4 grid grid-cols-3 gap-3 text-sm">
                  <div className="rounded-2xl border border-slate-700/70 bg-slate-950/50 p-3">
                    <p className="text-slate-500">成交金额</p>
                    <p className="mt-1 font-semibold text-cyan-100">{formatCurrency(selectedAgent.salesAmount)}</p>
                  </div>
                  <div className="rounded-2xl border border-slate-700/70 bg-slate-950/50 p-3">
                    <p className="text-slate-500">订单数</p>
                    <p className="mt-1 font-semibold text-white">{formatNumber(selectedAgent.orderCount)}</p>
                  </div>
                  <div className="rounded-2xl border border-slate-700/70 bg-slate-950/50 p-3">
                    <p className="text-slate-500">转化率</p>
                    <p className="mt-1 font-semibold text-white">{formatPercent(selectedAgent.conversionRate)}</p>
                  </div>
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <Field label="姓名">
                  <Input value={formValues.name} onChange={(event) => setFormValues((current) => ({ ...current, name: event.target.value }))} />
                </Field>
                <Field label="手机号">
                  <Input value={formValues.mobile} onChange={(event) => setFormValues((current) => ({ ...current, mobile: event.target.value }))} />
                </Field>
                <Field label="区域">
                  <Input value={formValues.region} onChange={(event) => setFormValues((current) => ({ ...current, region: event.target.value }))} />
                </Field>
                <Field label="执照编号">
                  <Input
                    value={formValues.licenseNumber}
                    onChange={(event) => setFormValues((current) => ({ ...current, licenseNumber: event.target.value }))}
                  />
                </Field>
                <Field label="状态">
                  <Select value={formValues.status} onChange={(event) => setFormValues((current) => ({ ...current, status: event.target.value as Agent['status'] }))}>
                    <option value="active">active</option>
                    <option value="inactive">inactive</option>
                  </Select>
                </Field>
                <Field label="月目标金额">
                  <Input
                    type="number"
                    value={formValues.monthlyTarget}
                    onChange={(event) => setFormValues((current) => ({ ...current, monthlyTarget: Number(event.target.value) || 0 }))}
                  />
                </Field>
              </div>

              <Field label="备注">
                <Textarea
                  value={formValues.remark}
                  onChange={(event) => setFormValues((current) => ({ ...current, remark: event.target.value }))}
                />
              </Field>

              <div className="rounded-2xl border border-amber-400/20 bg-amber-400/10 p-4 text-sm leading-6 text-amber-100">
                页面在这里刻意暴露了未来接口会遇到的问题：是否允许机构直接修改手机号、区域、执照编号；状态切换是否需要审批理由；保存成功后是否返回最新统计字段。
              </div>

              <Button
                className="w-full justify-center"
                onClick={() => updateAgentMutation.mutate({ agentId: selectedAgent.id, values: formValues })}
                disabled={updateAgentMutation.isPending}
              >
                {updateAgentMutation.isPending ? '保存中...' : '保存 Agent 变更'}
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
