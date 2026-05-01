'use client'

import { usePathname } from 'next/navigation'
import { Menu, Bell, LogOut } from 'lucide-react'
import { useState } from 'react'
import { useAuth } from '@/hooks/useAuth'

const PAGE_TITLES: Record<string, string> = {
  '/':            'نظرة عامة',
  '/bookings':    'الحجوزات',
  '/clients':     'العملاء',
  '/services':    'الخدمات',
  '/staff':       'الموظفين',
  '/memberships': 'الاشتراكات',
  '/reports':     'التقارير',
  '/settings':    'الإعدادات',
}

interface TopbarProps {
  onMenuClick: () => void
}

export function Topbar({ onMenuClick }: TopbarProps) {
  const pathname  = usePathname()
  const { session, logout } = useAuth(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)

  const title = Object.entries(PAGE_TITLES).find(([path]) =>
    path === '/' ? pathname === '/' : pathname.startsWith(path),
  )?.[1] ?? 'nudge'

  return (
    <header className="h-16 bg-dark-surface1 border-b border-dark-border flex items-center justify-between px-4 lg:px-6 gap-4 sticky top-0 z-30">
      {/* Left: hamburger (mobile) + title */}
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="lg:hidden text-neutral-400 hover:text-white transition-colors p-1"
        >
          <Menu size={22} />
        </button>
        <h1 className="text-base font-bold text-white">{title}</h1>
      </div>

      {/* Right: actions */}
      <div className="flex items-center gap-2">
        {/* Notifications */}
        <button className="w-9 h-9 rounded-xl border border-dark-border flex items-center justify-center text-neutral-400 hover:text-white hover:bg-white/5 transition-all relative">
          <Bell size={18} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-brand-500 rounded-full" />
        </button>

        {/* User menu */}
        <div className="relative">
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="flex items-center gap-2 bg-dark-surface2 border border-dark-border rounded-xl px-3 py-1.5 hover:bg-white/5 transition-all"
          >
            <div className="w-6 h-6 rounded-full bg-brand-500/20 flex items-center justify-center text-xs font-bold text-brand-400">
              {session?.user?.name?.[0] ?? '؟'}
            </div>
            <span className="text-sm font-medium text-white hidden sm:block">
              {session?.user?.name ?? 'المستخدم'}
            </span>
          </button>

          {dropdownOpen && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setDropdownOpen(false)} />
              <div className="absolute left-0 top-12 z-50 bg-dark-surface1 border border-dark-border rounded-xl shadow-2xl py-1 w-48">
                <button
                  onClick={() => { setDropdownOpen(false); logout() }}
                  className="flex items-center gap-2 w-full px-4 py-2.5 text-sm text-red-400 hover:bg-red-500/10 transition-colors"
                >
                  <LogOut size={15} />
                  تسجيل الخروج
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </header>
  )
}
