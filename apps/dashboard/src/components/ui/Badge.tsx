import { cn } from '@/lib/utils'

interface BadgeProps {
  children: React.ReactNode
  className?: string
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'info' | 'neutral'
}

const variants = {
  default: 'bg-brand-500/15 text-brand-400 border-brand-500/20',
  success: 'bg-accent-500/15 text-accent-400 border-accent-500/20',
  warning: 'bg-amber-500/15 text-amber-400 border-amber-500/20',
  danger:  'bg-red-500/15 text-red-400 border-red-500/20',
  info:    'bg-blue-500/15 text-blue-400 border-blue-500/20',
  neutral: 'bg-neutral-500/15 text-neutral-400 border-neutral-500/20',
}

export function Badge({ children, className, variant = 'default' }: BadgeProps) {
  return (
    <span className={cn(
      'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold border',
      variants[variant],
      className,
    )}>
      {children}
    </span>
  )
}
