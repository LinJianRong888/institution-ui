import type { HTMLAttributes } from 'react'
import { cn } from '@/shared/lib/utils'

type BadgeTone = 'default' | 'success' | 'warning' | 'danger' | 'info'

const toneClassMap: Record<BadgeTone, string> = {
  default: 'border-slate-600/70 bg-slate-800/80 text-slate-200',
  success: 'border-emerald-400/20 bg-emerald-400/10 text-emerald-200',
  warning: 'border-amber-400/20 bg-amber-400/10 text-amber-200',
  danger: 'border-rose-400/20 bg-rose-400/10 text-rose-200',
  info: 'border-blue-400/20 bg-blue-400/10 text-blue-200',
}

type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  tone?: BadgeTone
}

const methodClassMap: Record<string, string> = {
  GET: 'border-emerald-400/20 bg-emerald-400/10 text-emerald-200',
  POST: 'border-blue-400/20 bg-blue-400/10 text-blue-200',
  PATCH: 'border-amber-400/20 bg-amber-400/10 text-amber-200',
}

export function Badge({ className, tone = 'default', ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-medium',
        toneClassMap[tone],
        className,
      )}
      {...props}
    />
  )
}

export function MethodBadge({ method, className }: { method: string; className?: string }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-mono font-semibold tracking-wide',
        methodClassMap[method] ?? toneClassMap.default,
        className,
      )}
    >
      {method}
    </span>
  )
}
