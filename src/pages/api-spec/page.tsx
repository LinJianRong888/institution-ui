import { useQuery } from '@tanstack/react-query'
import { FileJson2, GitPullRequestArrow, Waypoints } from 'lucide-react'
import { fetchApiSpecs } from '@/mocks/repositories/institution-repository'
import { Badge } from '@/shared/ui/badge'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/shared/ui/card'

export function ApiSpecPage() {
  const apiSpecQuery = useQuery({
    queryKey: ['api-specs'],
    queryFn: fetchApiSpecs,
  })

  if (!apiSpecQuery.data) {
    return <div className="p-6 text-sm text-slate-400">正在整理 API 草案...</div>
  }

  return (
    <div className="space-y-6">
      <Card className="rounded-[28px] bg-gradient-to-br from-cyan-300/10 via-slate-950/50 to-slate-950/30">
        <CardHeader>
          <CardTitle className="text-xl">前端反推 API 的建议方法</CardTitle>
          <CardDescription>当前页面是给会议直接看的，帮助把“看起来需要”的内容转成后端任务。</CardDescription>
        </CardHeader>
        <CardContent className="grid gap-4 lg:grid-cols-3">
          <div className="rounded-2xl border border-slate-700/70 bg-slate-950/50 p-4">
            <div className="flex items-center gap-2 font-medium text-white">
              <Waypoints className="h-4 w-4 text-cyan-200" />
              先确认页面动作
            </div>
            <p className="mt-3 text-sm leading-6 text-slate-300">每个按钮、筛选、图表都要对应一个明确查询或写入动作。</p>
          </div>
          <div className="rounded-2xl border border-slate-700/70 bg-slate-950/50 p-4">
            <div className="flex items-center gap-2 font-medium text-white">
              <FileJson2 className="h-4 w-4 text-cyan-200" />
              再确认字段口径
            </div>
            <p className="mt-3 text-sm leading-6 text-slate-300">特别是金额、时间、分页、排序和状态枚举，需要会议上现场定清。</p>
          </div>
          <div className="rounded-2xl border border-slate-700/70 bg-slate-950/50 p-4">
            <div className="flex items-center gap-2 font-medium text-white">
              <GitPullRequestArrow className="h-4 w-4 text-cyan-200" />
              最后拆成接口任务
            </div>
            <p className="mt-3 text-sm leading-6 text-slate-300">把这页内容直接转成后端 issue 或 PR checklist 即可。</p>
          </div>
        </CardContent>
      </Card>

      <div className="grid gap-6">
        {apiSpecQuery.data.map((section) => (
          <Card key={section.id} className="rounded-[28px]">
            <CardHeader className="flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
              <div>
                <div className="flex items-center gap-3">
                  <CardTitle className="text-xl">{section.title}</CardTitle>
                  <Badge>{section.method}</Badge>
                </div>
                <CardDescription className="mt-2">{section.intent}</CardDescription>
              </div>
              <code className="rounded-2xl border border-slate-700/70 bg-slate-950/60 px-4 py-3 text-sm text-cyan-100">
                {section.endpoint}
              </code>
            </CardHeader>
            <CardContent className="grid gap-4 lg:grid-cols-2">
              <div className="rounded-2xl border border-slate-700/70 bg-slate-950/45 p-4">
                <p className="text-sm font-medium text-white">查询参数 / 请求信息</p>
                <ul className="mt-3 space-y-2 text-sm text-slate-300">
                  {section.queryFields.map((field) => (
                    <li key={field} className="rounded-xl border border-slate-800/70 bg-slate-950/55 px-3 py-2">
                      {field}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="rounded-2xl border border-slate-700/70 bg-slate-950/45 p-4">
                <p className="text-sm font-medium text-white">核心返回字段</p>
                <ul className="mt-3 space-y-2 text-sm text-slate-300">
                  {section.responseFields.map((field) => (
                    <li key={field} className="rounded-xl border border-slate-800/70 bg-slate-950/55 px-3 py-2">
                      {field}
                    </li>
                  ))}
                </ul>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
