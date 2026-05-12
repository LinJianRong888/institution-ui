import { cva, type VariantProps } from 'class-variance-authority'
import type { ButtonHTMLAttributes } from 'react'
import { cn } from '@/shared/lib/utils'

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-2 text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300/60 disabled:pointer-events-none disabled:opacity-50 active:scale-[0.97]',
  {
    variants: {
      variant: {
        primary:
          'border-cyan-300/30 bg-cyan-300 text-slate-950 hover:bg-cyan-200 hover:shadow-[0_0_24px_rgba(94,234,212,0.18)]',
        secondary:
          'border-slate-600/60 bg-slate-900/60 text-slate-100 hover:bg-slate-800/80 hover:border-slate-500/80',
        ghost: 'border-transparent bg-transparent text-slate-200 hover:bg-slate-800/70',
        danger:
          'border-rose-400/30 bg-rose-400/90 text-rose-950 hover:bg-rose-300 hover:shadow-[0_0_24px_rgba(251,113,133,0.18)]',
      },
      size: {
        sm: 'px-3 py-1.5 text-xs',
        md: 'px-4 py-2 text-sm',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  },
)

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> &
  VariantProps<typeof buttonVariants>

export function Button({ className, variant, size, ...props }: ButtonProps) {
  return <button className={cn(buttonVariants({ variant, size }), className)} {...props} />
}
