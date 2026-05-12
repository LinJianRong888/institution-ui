import type { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react'
import { cn } from '@/shared/lib/utils'

type FieldProps = {
  label: string
  hint?: string
  children: ReactNode
}

export function Field({ label, hint, children }: FieldProps) {
  return (
    <label className="flex flex-col gap-2 text-sm text-slate-300">
      <span className="font-medium text-slate-200">{label}</span>
      {children}
      {hint ? <span className="text-xs text-slate-500">{hint}</span> : null}
    </label>
  )
}

export function Input(props: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        'rounded-xl border border-slate-700/70 bg-slate-950/60 px-3 py-2.5 text-slate-100 outline-none transition-all duration-200 placeholder:text-slate-500 focus:border-cyan-300/50 focus:ring-2 focus:ring-cyan-300/15 focus:bg-slate-950/80',
        props.className,
      )}
      {...props}
    />
  )
}

export function Select(props: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      className={cn(
        'rounded-xl border border-slate-700/70 bg-slate-950/60 px-3 py-2.5 text-slate-100 outline-none transition-all duration-200 focus:border-cyan-300/50 focus:ring-2 focus:ring-cyan-300/15',
        props.className,
      )}
      {...props}
    />
  )
}

export function Textarea(props: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={cn(
        'min-h-28 rounded-xl border border-slate-700/70 bg-slate-950/60 px-3 py-2.5 text-slate-100 outline-none transition-all duration-200 placeholder:text-slate-500 focus:border-cyan-300/50 focus:ring-2 focus:ring-cyan-300/15',
        props.className,
      )}
      {...props}
    />
  )
}
