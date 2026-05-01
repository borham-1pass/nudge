'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard, Calendar, Users, Briefcase,
  UserCog, CreditCard, BarChart3, Settings, X,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import { type Session } from '@/lib/auth'

const navItems = [
  { href: '/',             label: 'نظرة عامة',    icon: LayoutDashboard },
  { href: '/bookings',     label: 'الحجوزات',      icon: Calendar       },
  { href: '/clients',      label: 'العملاء',       icon: Users          },
  { href: '/services',     label: 'الخدمات',       icon: Briefcase      },
  { href: '/staff',        label: 'الموظفين',      icon: UserCog        },
  { href: '/memberships',  label: 'الاشتراكات',    icon: CreditCard     },
  { href: '/reports',      label: 'التقارير',      icon: BarChart3      },
  { href: '/settings',     label: 'الإعدادات',     icon: Settings       },
]

interface SidebarProps {
  session: Session | null
  onClose?: () => void
  mobile?: boolean
}

export function Sidebar({ session, onClose, mobile }: SidebarProps) {
  const pathname = usePathname()

  const businessName = session?.business?.nameAr ?? session?.business?.name ?? 'مشروعك'

  return (
    <aside className={cn(
      'flex flex-col h-full bg-dark-surface1 border-l border-dark-border',
      mobile ? 'w-72' : 'w-64',
    )}>
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-dark-border">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center">
            <span className="text-white font-black text-sm">N</span>
          </div>
          <div>
            <div className="text-sm font-black text-white leading-none">nudge</div>
            <div className="text-[11px] text-neutral-500 mt-0.5 truncate max-w-[120px]">{businessName}</div>
          </div>
        </div>
        {mobile && onClose && (
          <button onClick={onClose} className="text-neutral-400 hover:text-white transition-colors">
            <X size={18} />
          </button>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 p-3 space-y-0.5 overflow-y-auto">
        {navItems.map(({ href, label, icon: Icon }) => {
          const active = href === '/' ? pathname === '/' : pathname.startsWith(href)
          return (
            <Link
              key={href}
              href={href}
              onClick={onClose}
              className={cn('nav-link', active && 'active')}
            >
              <Icon size={18} />
              <span>{label}</span>
            </Link>
          )
        })}
      </nav>

      {/* Footer — plan badge */}
      <div className="p-3 border-t border-dark-border">
        <div className="bg-dark-surface2 rounded-xl px-3 py-2.5 flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-brand-500/20 flex items-center justify-center text-sm">
            {session?.user?.name?.[0] ?? '؟'}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-semibold text-white truncate">{session?.user?.name ?? 'المستخدم'}</p>
            <p className="text-[11px] text-neutral-500 capitalize">{session?.business?.plan ?? 'starter'}</p>
          </div>
        </div>
      </div>
    </aside>
  )
}
